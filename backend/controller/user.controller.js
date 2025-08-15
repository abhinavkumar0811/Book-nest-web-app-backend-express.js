import express from 'express'
import { ApiErrors as apiError} from "../utilities/ApiError.js";
import { ApiResponse as apiResponse } from "../utilities/ApiResponse.js";
import { uploadFileOnCloudinary } from "../utilities/cloudinary.js";
import { sendMail } from "../utilities/nodeMailer.js";
import { otp as otpGenretingFn} from "../utilities/otpGenerator.js";
import { User } from "../model/user.model.js";


// declear options globally
var options = {
    httpOnly: true,
    secure: false // for testing - local server
}

// signup
export const signUp = async (req, res) => {
  let generatedOtp;

  try {
     
    const {userName, email, name, dateOfBirth, phoneNo, password, userOtp, serverOtp, confirmPassword} = req.body;

  

     // email and username validation
      const isEmailExist = await User.findOne({email});
      const isUsernameExist = await User.findOne({userName});
       
       if(isEmailExist){
         throw new apiError(409, 'Another user registed from this mail');
       }
       
       if(isUsernameExist){
         throw new apiError(409, 'username is taken');
       }
 
       //validate avatar
       const avatarLocalpath = req.files?.avatar?.[0]?.path;
       const resumeLocalPath = req.files?.resume?.[0]?.path;
 
          if(!avatarLocalpath){
           throw new apiError(400, 'upload your profile photo');
          }
 
            // password and confirm password validation
        if(password !== confirmPassword){
           throw new apiError(401, 'password does match to confirm password');
        }
      
     // generate otp 
     if(!userOtp){
      generatedOtp = otpGenretingFn();
        if(!generatedOtp){
         throw new apiError(501, 'field to generate try again after sometime')
        }

      // send otp on the mail
      await sendMail(email, 'signup varification - Booknest.com', `your varification otp is ${generatedOtp}`);
      return  res.json(new apiResponse(200, {serverOtp:generatedOtp}, 'otp successfully sent on email'))

      }
          //validate otp
     if(serverOtp !== userOtp){
        throw new apiError(401, 'Enter valid otp')
     }


     
        
      
    // upload on cloudinary
    const avatar = await uploadFileOnCloudinary(avatarLocalpath);
    const resume = await uploadFileOnCloudinary(resumeLocalPath);
        
         if(!avatar.url){
          throw new apiError(502, 'Field to upload profile photo on the cloud');
         }
         if(!resume?.url){
          throw new apiError(502, 'Field to upload resume on the cloud')
         }
     
  
     // crete new user
     const user = await User.create({
       name,
       userName,
       email,
       password: password,
       dateOfBirth,
       phoneNo,
       otp: generatedOtp,
       avatar: avatar.url,
       resume: resume?.url
     })

     const createdUser = await User.findById(user._id).select(
      "-password -refreshToken -accessToken -otp -varify"
     );
        if(!createdUser){
          throw new apiError(500, {}, 'something went wrong while registring');
        }
    
   return res.status(201).json(
      new apiResponse(
        200, 
        {createdUser},
        'user successfully registered'
      )
   );  

  } catch (error) {
    console.log('user not regisred due to some error', error);
    res.status(500).json(
      new apiError(500, 'user not registered', [error.message])
    )
  }

        
}



