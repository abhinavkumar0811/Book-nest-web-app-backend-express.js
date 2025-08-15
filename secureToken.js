import crypto from 'crypto';

const secretKey = crypto.randomBytes(64).toString('hex'); // 512-bit key
console.log('Your Secret Key:', secretKey);
