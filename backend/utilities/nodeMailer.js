import nodemailer from 'nodemailer'


const transporter = nodemailer.createTransport({

    service: 'gmail',
    auth:{
        user: 'xman38111@gmail.com',
        pass:'cofw rqvx fstc rcjv'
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
              console.log(`Email successfully send to the user :: ${mail.response}`)
          }

          return mail;

    } catch (error) {
        console.log(`Failed to send the mail to the user :: ${error}`); 
    }
    
}


export { sendMail } 