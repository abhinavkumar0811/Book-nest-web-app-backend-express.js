import {v2 as cloudinary} from 'cloudinary'
import { error } from 'console'
import fs from 'fs'


const uploadFileOnCloudinary = async (localFilePath) => {
    
  try {
      cloudinary.config({
          cloud_name: process.env.CLOUD_NAME,
          api_key: process.env.CLOUD_API_KEY,
          api_secret: process.env.CLOUD_API_SECRET,
      })
  } catch (error) {
    console.log('cloudinary not configured ::', error)
  }

    try {

     if (localFilePath) {

           const response = await cloudinary.uploader.upload(localFilePath, {
               resource_type: 'auto' // it will auto understand whats the file (image / vidio / jpg ...)
               // foloder select in cloudinary where it store - not impliment
               //chunk - devide large  size of file in 2 path then upload it - not implimented
           });
           
           if(response){ 
               console.log('file has been uploaded to the cloudinary from remote server side folder')
           }
   
           // delete the local server file from the server after uploading
           fs.unlink(localFilePath, (error) =>{
               if (error) {
                   console.log('file uploaded to cloudinary but not deleted from the remote server')
               }else{
                   console.log('file has been deleted from the remote server after uploading on the cloudinary')
               }
           })
   
         
           return response   
     }
    } catch (error) {
         // if it will not upload and give error then also deleted the file from the local server 
         fs.unlink(localFilePath, (error) =>{
            if (error) {

                console.log('file has been successfully deleted from the remote server')
                throw new Error('file has not been upload on the cloudinary from remote server due to some error:: ', error)
                

            } else {
                console.log('during error of not uploading file has been not deleted from the local server !!')
            }
         })

    }
}

export {uploadFileOnCloudinary}