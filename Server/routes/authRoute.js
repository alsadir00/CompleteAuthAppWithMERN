import express from 'express'
import { isAuthenticated, login, logout, register, resetPassword, sendRestOtp, sendVerifyOtp, verifyEmail } from '../controllers/authController.js';
import userAuth from '../middleware/userAuth.js';
// import passport from 'passport';
// import jwt from 'jsonwebtoken'

const authRouter = express.Router();


authRouter.post('/register', register)
authRouter.post('/login', login)
authRouter.post('/logout', logout)
authRouter.post('/sendvotp',userAuth, sendVerifyOtp)
authRouter.post('/verifye',userAuth,verifyEmail)
authRouter.get('/isAuthenticated',userAuth,isAuthenticated)
authRouter.post('/sendrotp', sendRestOtp)
authRouter.post('/reset',resetPassword)




export default authRouter;