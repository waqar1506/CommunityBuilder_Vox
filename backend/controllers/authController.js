const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const registerUser = async (req,res) =>{
    try{
        const {name,email,password} = req.body;

        if(!name|| !email || !password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        const existUser = await User.findOne({ email });
        if(existUser){
            return res.status(400).json({
                message:"User alreay exists"
            })
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,email,password:hashPassword
        })

        res.status(201).json({
            message:"User Registered Successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role: user.role
            }
        })
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error:err.message
        })
    }
}

const loginUser = async (req,res) =>{
    try{
        const {email,password} = req.body;

        if(!email||!password){
            return res.status(400).json({
                message:"Email and Password are required"
            })
        }

        const user = await User.findOne({email})
        if(!user){
            return res.status(401).json({
                message:"Invalid email or password"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if(!isPasswordCorrect){
            return res.status(401).json({
                message:"Invalid email or password"
            })
        }

        const token = jwt.sign({
            userId: user._id,
            role:user.role
        },
        process.env.JWT_SECRET,{
            expiresIn:"1d"
        }
    )
    res.status(200).json({
        message:"Login Successful",
        token,
        user:{
            id: user._id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    })
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error: err.message
        })
    }
}
module.exports = {registerUser,loginUser};