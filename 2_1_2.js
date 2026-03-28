// sign.js
const crypto = require('crypto');

// generate keys
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048
});

// sign function
function signMessage(message, privateKey) {
    const sign = crypto.createSign('SHA256');
    sign.update(message);
    sign.end();
    return sign.sign(privateKey, 'hex');
}

// verify function
function verifyMessage(message, signature, publicKey) {
    const verify = crypto.createVerify('SHA256');
    verify.update(message);
    verify.end();
    return verify.verify(publicKey, signature, 'hex');
}

// Example
let msg = "Hello Blockchain";

let signature = signMessage(msg, privateKey);
console.log("Signature:", signature);

let isValid = verifyMessage(msg, signature, publicKey);
console.log("Valid:", isValid);