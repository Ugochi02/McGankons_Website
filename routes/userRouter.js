const router = require('express').Router();
const { registerUser, loginUser, resendOtp, forgotPassword, resetPassword, verifyEmail, changePassword, getUserProfile} = require('../controllers/userController');

const { registerUserValidation, loginUserValidation, verifyEmailValidation, forgotPasswordValidation, resetPasswordValidation, changePasswordValidation } = require('../validation/userValidation');

const { authenticate } = require('../middlewares/authentication');

router.post('/register', registerUserValidation, registerUser);
router.post('/login', loginUserValidation, loginUser);
router.post('/verify-email', verifyEmailValidation, verifyEmail);
router.post('/resend-otp',  resendOtp);
router.post('/forgot-password', forgotPasswordValidation, forgotPassword);
router.post('/reset-password', resetPasswordValidation, resetPassword);
router.post('/change-password', authenticate, changePasswordValidation, changePassword);
router.get('/profile', authenticate, getUserProfile);

module.exports = router    