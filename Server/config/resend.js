import {Resend} from 'resend'
import 'dotenv/config'

const resend = new Resend(process.env.EMAIL_API);
const sendEmail = async ({to, subject, html}) => {
    try {
        const response = await resend.emails.send({
            from: process.env.SENDER_EMAIL,
            to,
            subject,
            html,
        });
        console.log("WEmail sent: ", response);
        
    } catch (error) {
        console.log(error.message);
    }
}

export default sendEmail