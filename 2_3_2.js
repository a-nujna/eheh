const { Blockchain, Transaction } = require('./2_3_1blockchain');

let myCoin = new Blockchain();

// create transactions
myCoin.createTransaction(new Transaction("A", "B", 50));
myCoin.createTransaction(new Transaction("B", "C", 30));

// mine block
console.log("Mining...");
myCoin.minePendingTransactions("Miner1");

// display chain
console.log(JSON.stringify(myCoin, null, 2));