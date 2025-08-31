import userModel from '../models/userModel.js'

export const userData = async (req, res) => {
    try {

    
        const user = await userModel.findById(req.userId)

        if(!user) {
            return res.json({success : false , message : "No user with such Email!"}) 
        }

        res.json({success: true,
            userData: {
                name: user.name,
                isVerified: user.isVerified
            }
        })
        
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message}) 
    }
}
