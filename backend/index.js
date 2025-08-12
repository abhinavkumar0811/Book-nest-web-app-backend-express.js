import dotenv from 'dotenv';
dotenv.config({
    path: './.env'
});

import express from 'express';
import { app } from './app.js';
import { dbConnection } from './db/databaseConnection.js';


const port =  8016 || process.env.PORT 



dbConnection()
            .then((error) =>{

                app.listen(port, (error) => {
                    if(error){
                        console.log(` Faild server not started :: ${error} `);
                    }else{
                        console.log('server started successfully :: ', port);
                    }
                });

            })

     