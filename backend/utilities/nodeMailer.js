import nodemailer from 'nodemailer'


const transporter = nodemailer.createTransport({

    service: 'gmail',
    auth:{
        user: process.env.APP_GMAIL,
        pass: process.env.APP_PASS
    },

})

// function for send the mail
const sendMail = async (to, subject, text) => {

    try {
        
        const mailOptions = {
            from: process.env.APP_GMAIL,
            to,
            subject,
            text,
        }

        const mail = await transporter.sendMail(mailOptions)
          if(mail){
              console.log(`Mail successfully send to the user :: ${mail.response}`)
          }

          return mail;

    } catch (error) {
        console.log(`Failed to send the mail to the user :: ${error}`); 
    }
    
}


export { sendMail } 