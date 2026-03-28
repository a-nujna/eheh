// hash.js
const crypto = require('crypto');
const keccak256 = require('keccak256');

function getHashes(message) {
    // SHA-256
    const sha256Hash = crypto.createHash('sha256')
                             .update(message)
                             .digest('hex');

    // Keccak-256
    const keccakHash = keccak256(message).toString('hex');

    return {
        sha256: sha256Hash,
        keccak256: keccakHash
    };
}

// Example
console.log(getHashes("Hello"));