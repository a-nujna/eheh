// blockchain.js
const crypto = require('crypto');

// Block class
class Block {
    constructor(index, previousHash, timestamp, data) {
        this.index = index;
        this.previousHash = previousHash;
        this.timestamp = timestamp;
        this.data = data;
        this.hash = this.calculateHash();
    }

    // calculate SHA-256 hash
    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.index + this.previousHash + this.timestamp + this.data)
            .digest('hex');
    }
}

// create blocks
let block1 = new Block(1, "0", Date.now(), "First Block");
let block2 = new Block(2, block1.hash, Date.now(), "Second Block");
let block3 = new Block(3, block2.hash, Date.now(), "Third Block");

// display blocks
console.log(block1);
console.log(block2);
console.log(block3);