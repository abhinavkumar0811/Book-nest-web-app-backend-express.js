import optGenerator from 'otp-generator'


const otp = optGenerator.generate(4,
    {
        specialChars: false,
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
    }
)
// console.log('otp generated ::', otp)

export {otp}