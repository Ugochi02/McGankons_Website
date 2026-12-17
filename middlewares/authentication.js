const jwt = require('jsonwebtoken')
const User = require("../models");

exports.authenticate = async (req, res, next) => {
    try {
        // console.log('Request Object: ', req.headers.authorization)
        const auth = req.headers.authorization;
        if(!auth){
            return res.status(401).json({
                message: 'Auth not found'
            })
        }
        const token = auth.split(' ')[1]

        const decodedToken = await jwt.verify(token, process.env.JWT_SECRET)
        console.log(decodedToken)
        const user = await User.findById(decodedToken.id)
        if(!user){
            return res.status(401).json({
                message: 'Auth Failed User not found'
            })
        }

        req.user = decodedToken;
        next()
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}