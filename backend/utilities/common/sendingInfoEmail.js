import { otp } from "../otpGenerator";

const otpVarificationTemplate =  (userName, otp, verificationLink) =>{

     return `Book Nest Web Application — Email verification

Hi ${userName},

Use the code below to verify your email for Book Nest Web Application.

Verification code: ${otp}

Or click the verification link:
${verificationLink}

This code will expire in 10 minutes. If you did not request this, ignore this message or contact support at support@booknest.example.

Thanks,
Book Nest Web Application Team`;

}

export {otpVarificationTemplate}