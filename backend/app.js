import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan'


const app = express();

app.use(express.json({ limit: '500kb'}));
app.use(express.urlencoded({ extended: true}));  // deal with the complex qs
app.use(express.static('staticFiles')) 
app.use(cookieParser())
app.use(morgan('dev'))   // log the http incommingrequest
// -- cors not implimented


// router configure
import userRouter from './router/user.router.js';


app.use('/api/v1/booknest', userRouter)






export {app}