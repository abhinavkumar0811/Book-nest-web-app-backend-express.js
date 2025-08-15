import optGenerator from "otp-generator";


const otp = () => {
  return optGenerator.generate(4, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });
};

// const result = otp()
// console.log(result)

export { otp };
