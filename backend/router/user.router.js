import express from 'express';

// midware imports
import { validation } from '../middleware/validation.midware.js';
import { uploads } from '../middleware/multer.midware.js';


// validation imports
import { signupValidation } from '../validation/user.validation.js';

// controllers imports
// import userController from '../controller/user.controller.js'
import { signUp } from '../controller/user.controller.js';

const router = express.Router()








router.post('/signup', validation(signupValidation) , uploads.fields([
   {
     name: 'avatar',
     maxCount: 1
   },
   
   {
    name: 'resume',
    maxCount: 1
   }
]), signUp)
// router.post('/signup',  signUp)


// test route
router.get('/test', ( _ , res) =>{
    res.send('<h1>Hello users welcome all on booknest.com </h1> <p> this page under maintance...</p>')
})



export default router;