import mongoose from "mongoose";


const dbConnection = async () => {
    
   try {
     const connectionInstance = await mongoose.connect(process.env.DB_URL);
     console.log(`host name :: ${connectionInstance.connection.host}`)
     console.log(`db name:: ${connectionInstance.connection.name}`)
     console.log(`host port:: ${connectionInstance.connection.port}`);
     console.log(`ready state:: ${connectionInstance.connection.readyState}`);
     
     if(connectionInstance){
      console.log('Database connected successfully')
     }

   } catch (error) {
     console.log("Database not connected ", error)
     process.exit(1)
   }
}

export {dbConnection}


// readystate -show the connection state (0- not connected) (1-connected) (2- connecting)