const userModel = require("../src/model/user.model")
const jwt = require('jsonwebtoken')
const cookieParser = require("cookie-parser")



async function registerUser(req, res){
    const {name,email, password} = req.body;

    const isUserExists = await userModel.findOne({
        email
    })

    if(isUserExists) {
        return res.status(409).json({
            message: "user already exists"
        })
    }

    const user = await userModel.create({
        name, email, password
    })

    const token = jwt.sign({     //creates token
        id: user._id,
        // name: user.name,
        // password: user.password
    }, process.env.JWT_SECRET)   

    res.cookie("testtoken",token)

    res.status(201).json({
        message: "user registered successfully",
        user,
        token
    })

}

module.exports = {registerUser};
