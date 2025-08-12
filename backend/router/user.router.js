import express from 'express';

const router = express.Router()












router.get('/test', ( _ , res) =>{
    res.send('<h1>Hello users welcome all on booknest.com </h1> <p> this page under maintance...</p>')
})



export default router;