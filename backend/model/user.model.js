import mongoose from 'mongoose';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';


const userSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true,
            index: true,
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true
        },
        name:{
            type: String,
            required: true
        },
        dataOfBirth:{
            type: Date,
        },
        phoneNo: {
            type: Number,
            required: true,
        },
        password:{
            type: String,
            min: [6, 'please Enter password greater then 6 digit'],
            required: true

        },
        avatar:{
            type: String
        },
        resume:{
            type: String
        },
            otp: {
            type: Number,
            default: 0
        },
        verify: {
            type: Boolean,
            default: false
        },
        accessToken: {
            type: String,
            default: null
        },
        refreshToken: {
            type: String,
            default: null
        }
    
    },
     {timestamps: true})

     // password hashing
userSchema.pre('save', async function (next) {
    
    try {
        
        if(this.password.isModified('password')){
            
            const salt = await bcrypt.genSalt(10) // algo - procees 10 round
            this.password =  await bcrypt.hash(this.password , salt)
        }

        return next();
    } catch (error) {
        console.log('Field to hash password :: ', error);
    }
});

//  method for compare the password 
userSchema.methods.isComparePassword = async (password) => {
    
    return await bcrypt.compare(password, this.password)
}

// method for generating access token 
userSchema.methods.generateAcceesToken = async () => {
    
   return jwt.sign(
        {
        _id: this._id,
        email: this.email
    },
     process.env.ACCESS_TOKEN_SECRET,
     {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRE
     }
 )

}

//  method for generating refresh token 
userSchema.methods.generateRefreshToken = async () => {

    return jwt.sign(
        {
            _id: this._id,
            email: this.email
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRE
        }
    )
    
}

const User = new mongoose.model('User', userSchema)


export {User}

