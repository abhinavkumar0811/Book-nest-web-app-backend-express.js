import cookieParser from 'cookie-parser';
import express from 'express';


const app = express();

app.use(express.json({ limit: '500kb'}));
app.use(express.urlencoded({ extended: true}));  // deal with the complex qs
app.use(express.static('staticFiles')) 
app.use(cookieParser())
// -- cors not implimented


// router configure
import userRouter from './router/user.router.js';

app.use('/api/v1/booknest', userRouter)






export {app}