const {User} = require('../models');
const bcrypt = require('bcrypt');
const sendEmail = require('../utilis/email.js');
// const cloudinary = require('../config/cloudinary.js');
const {sendEmailTemplate}= require('../utilis/emailTemplate.js');
const { resendOtpTemplate } = require('../utilis/emailTemplate.js');
const otp_generator = require('otp-generator');
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password, confirmPassword } = req.body;
        const user = await User.findOne({
    where: {
        email: email.toLowerCase()
    }
});
        if (user) {
            return res.status(400).json({
                message: `User with Email: ${email} already exists`
            })
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Confirm Password does not match"
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, saltedRounds)

        const otp = otp_generator.generate(6, {lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false});

        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        const data = {
            firstName,
            lastName,
            email: email.toLowerCase(),
            password: hashedPassword,
            otp,
            otpExpiry,
            isVerified: false
        }

        const newUser = await User.create(data);

        const emailContent = {
            name: newUser.firstName,
            email: newUser.email,
            subject: "Welcome to AE-FUNAI Portal",
            htmlContent:`<html><head></head><body><p>Hello,${newUser.firstName}</p>We are thrilled to have you onboard, Please use the OTP below to verify your account. <br>${otp} </p>
            </body></html>`
        }

        await sendEmail(emailContent)

        res.status(201).json({
            message: "User created successfully",
            data: newUser
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        console.log(isPasswordCorrect)
        if (isPasswordCorrect == false) {
            return res.status(400).json({
                message: "Invalid Password"
            })
        }

        if (user.isVerified == false) {
            return res.status(400).json({
                message: 'User not verified, please check your email for the OTP sent to you.'
            })
        }

        const token = await jwt.sign({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        }, process.env.JWT_SECRET, {expiresIn: '5 minutes'})

        res.status(200).json({
            message: "Login successful",
            data: user,
            token
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ 
            where: {
                email: email.toLowerCase()
            }
        })

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        if (user.otp !== otp) {
            return res.status(400).json({
                message: 'Invalid OTP'
            })
        }

         if (new Date() > new Date(user.otpExpiry)) {
      return res.status(400).json({
        message: "OTP has expired"
      });
    }

        user.isVerified = true;
        user.otp = null,
        user.otpExpiry = null;

        await user.save()

        res.status(200).json({
            message: 'Email verified successfully',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.forgotPassword = async(req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({email: email.toLowerCase() })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const otp = otp_generator.generate(6, 
            {lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false });

             const emailContent = {
            subject: 'Password Reset',
            email,
            name: user.firstName,
            htmlContent: sendEmailTemplate(user.firstName, otp)
        }

        user.otp = otp;
        await sendEmail(emailContent)
        await user.save()

        res.status(200).json({
            message: 'Forgot Password is successfully',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword, confirmPassword } = req.body;
        const user = await User.findOne({email: email.toLowerCase()});
        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        if (user.otp !== otp) {
            return res.status(401).json({
                message: "Invalid OTP"
            })
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: "Confirm Password does not match"
            })
        }

        const saltedRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)
        user.password = hashedPassword
        user.otp = null
        await user.save() 

        res.status(200).json({
            message: 'Password Reset Successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.resendOtp = async (req, res) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({
            where: {
                email: email.toLowerCase()
            }
        });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const otp = otp_generator.generate(6, {  lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false });

        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const emailContent = {
            subject: "OTP Resend",
            email,
            name: user.firstName,
            htmlContent: resendOtpTemplate(user.firstName, otp, otpExpiresAt.toLocaleString())
        }

        user.otp = otp
        user.otpExpiresAt = otpExpiresAt
        await sendEmail(emailContent)
        await user.save()

        await sendEmail({
      email: user.email,
      subject: "Your New OTP - McGankons",
      html: emailContent
    });

        res.status(200).json({
            message: "New OTP sent. please check your inbox"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.changePassword = async (req, res) => {
    try {
        const { id, email } = req.user;
        const {oldPassword, newPassword, confirmPassword } = req.body;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        if (newPassword == oldPassword) {
            return res.status(400).json({message: "Password does not match"})
        }


         if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: "new and confirm password must match"
            })
        }
        const verifyPassword = await bcrypt.compare(oldPassword, user.password);

         if (verifyPassword == false) {
            return res.status(400).json({
                message: "Incorrect password"
            })
        }

       
        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)

        user.password = hashedPassword
        await user.save()

        res.status(200).json({
            message: "password changed successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.getUserProfile = async (req, res) => {
    try {
        const {id} = req.params
        const users = await userModel.findById(id);

        if (!users) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: `All users found and the Total is: ${users.length}`,
            data: users
        })
    } catch (error) {
       res.status(500).json({
        message: error.message
       })
    }
}