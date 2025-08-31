import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

import sendEmail from '../config/resend.js'


export const register = async (req, res) => {
    const {name , email, password } = req.body;

    if(!name || !email || !password) {
        return res.json ({success: false , message : 'All fields are required!'})
    }

    try {
        const userExist = await userModel.findOne({email})
        if (userExist) {
            return res.json({success: false , message: 'User already exists!'})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new userModel({name, email, password: hashedPassword});
        await user.save();

        const token = jwt.sign({id: user._id}, process.env.MY_SECRET, {expiresIn: "3d"})

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 24 * 60 * 60 * 1000
        })

        // sending emailcons 
        await sendEmail({
            to: email,
            subject: "Welcome to MyApp - it is a welcoming email",
            html: `
              <h2>Hi ${name}, welcome!</h2>
              <p>It is IMAK, your ultimate Place for growth and success. Myname is Alsadir Ebrahim your assistant for everything related to our company! </p>
              <p>Have a good time chaw!</p>
            `
          });
         
        res.json({success: true})


    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message})   
    }
}

export const login = async (req, res) => {
    const {email, password} = req.body
    if (!email || !password) {
        return res.json({success: false , message : 'Missing Detailes'})
    }

    try {

        const user = await userModel.findOne({email})
        if (!user) {
            return res.json({success: false , message: 'No user with the email given. Please try to enter correct email'})
        }

        const isHim = await bcrypt.compare(password, user.password)

        if (!isHim) {
            return res.json({success: false , message:'Invalid Password' })
        }

        const token = jwt.sign({id: user._id}, process.env.MY_SECRET, {expiresIn: "3d"})

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3 * 24 * 60 * 60 * 1000
        })
         // sending emailcons 


        res.json({success: true,message : "you logged in successfully"})

        
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}

export const logout = async (req, res) => {

    try {
       res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 3 * 24 * 60 * 60 * 1000
    })

    res.json({success: true, message : "Logged Out"}) 
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
    
}

export const sendVerifyOtp = async (req, res) => {
    try {

        
        const user = await userModel.findById(req.userId)
        if (user.isVerified) {
            return res.json({success: false, message: "Account already verified"})
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000)) 
        user.otp = otp;
        user.otpExpairy = Date.now() + 24 * 60 * 60 * 1000

        await user.save()

        await sendEmail({
            to: user.email,
            subject: "Account Verification OTP",
            html: `
              <h2>Hi ${user.name}, welcome!</h2>
              <p>Your OTP is: <strong>${otp}</strong>, Verify your account as soon as possible! thank you!</p>
              <p>Expires in a day. Do not share it.</p>
            `
          });

        // const mailOptions = {
        //     from: process.env.SENDER_EMAIL,
        //     to: user.email,
        //     subject: "Account Verification OTP",
        //     text: `your OTP is ${otp}. verify your account using this OTP.`
        // }

        // await transporter.sendMail(mailOptions)

        res.json({success: true, message: 'Verification OTP sent on Your Email, check your gmail.'})

    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}

export const verifyEmail = async (req, res) => {
    const { otp} = req.body
    if (!req.userId || !otp) {
        return res.json({success: false , message : 'Missing Detailes'})
    }

    try {

        const user = await userModel.findById(req.userId)
        if (!user) {
            return res.json({success: false , message : "User doesn't exist "}) 
        }

        if(user.otp === "" || user.otp !== otp) {
            return res.json({success: false , message : "Invalid OTP"}) 
        }

        if (user.otpExpairy < Date.now()) {
            return res.json({success: false , message : "OTP expired! please try again!"}) 
        }
        user.isVerified = true
        user.otp = ''
        user.otpExpairy = 0
        
        await user.save()
        return res.json({success: true , message : "OTP verified successfully!"}) 
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}

export const isAuthenticated = async (req, res)=> {
    try {
        return res.json({success: true})  
        
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}

export const sendRestOtp = async (req, res) => {
    const {email} = req.body;
    if (!email) {
         return res.json({success : false , message : "Email is required for Reset!"}) 
    }
    try {

        const user = await userModel.findOne({email})
        if (!user) {
            return res.json({success : false , message : "No user with such Email!"}) 
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000)) 
        user.resetOtp = otp;
        user.resetOtpExpairy = Date.now() + 15 * 60 * 1000

        await user.save()

        await sendEmail({
            to: user.email,
            subject: "Password Rest OTP",
            html: `
              <h2>Hi ${user.name}, welcome!</h2>
              <p>Your OTP is: <strong>${otp}</strong>,  thank you!</p>
              <p>Expires in a day. Do not share it.</p>
            `
          });
          res.json({success: true, message: 'Reset OTP sent on Your Email, check your gmail.'})
        
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}

export const resetPassword = async (req, res) => {
    const {email, otp, newPassword} = req.body;
    if (!email || !otp || !newPassword) {
        return res.json({success : false , message : "Email, password and otp  are required for Reset!"}) 
   }

   try {

    const user = await userModel.findOne({email})
    if (!user) {
        return res.json({success : false , message : "No user with such Email!"}) 
    }
    if(user.resetOtp === "" || user.resetOtp !== otp) {
        return res.json({success: false , message : "Invalid OTP"}) 
    }

    if (user.resetOtpExpairy < Date.now()) {
        return res.json({success: false , message : "OTP expired! please try again!"}) 
    }
    const hashedPassword = await bcrypt.hash(newPassword,10)


    user.password = hashedPassword;
    user.resetOtp = ''
    user.resetOtpExpairy = 0

    await user.save()
    
    return res.json({success: true, message: "Password has been rest successfully"})


    
   } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
   }
}