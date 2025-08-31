import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email : {
        type: String,
        required: true ,
        unique: true
    },
    password: {
        type: String,
        required: function () {
            return this.provider === 'local';
          },
    },
    provider: {
        type: String,
        enum: ['local', 'google'],
        default: 'local',
      },
    googleId: {
        type: String,
        default: null,
      },
    photo: {
        type: String,
        default: '', // Optional: for profile picture (especially Google)
      },
    otp: {
        type: String,
        default: ''
    }, 
    otpExpairy: {
        type: Number ,
        default: 0
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    resetOtp: {
        type: String,
        default: ''
    }, 
    resetOtpExpairy: {
        type: Number ,
        default: 0
    }
})


const userModel = mongoose.models.user || mongoose.model('user', userSchema)

export default userModel