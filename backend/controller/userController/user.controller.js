import { User } from "../../model/user.model.js";
import apiResponse from '../../utilities/ApiResponse.js'
import apiErrors from '../../utilities/ApiError.js'
import { sendMail } from "../../utilities/nodeMailer.js";
import { uploadFileOnCloudinary } from "../../utilities/cloudinary.js";
import { otp } from "../../utilities/otpGenerator.js";


// declear options globally
var options = {
    httpOnly: true,
    secure: false // for testing - local server
}

// generate access and refresh token 
const generateAccessandRefreshToken = async (user_id) => {
    
    // pending  - tommorow

}