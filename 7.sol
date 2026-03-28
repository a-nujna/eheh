// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

contract CryptoWallet {

    // owners
    mapping(address => bool) public owners;

    // balances
    mapping(address => uint) public balances;

    // frozen accounts
    mapping(address => bool) public frozen;

    // modifiers
    modifier onlyOwner() {
        require(owners[msg.sender], "Not owner");
        _;
    }

    modifier notFrozen() {
        require(!frozen[msg.sender], "Account frozen");
        _;
    }

    // constructor
    constructor(address[] memory _owners) {
        for (uint i = 0; i < _owners.length; i++) {
            owners[_owners[i]] = true;
        }
    }

    // change ownership
    function changeOwnership(address newOwner) public onlyOwner {
        owners[newOwner] = true;
        owners[msg.sender] = false;
    }

    // deposit Ether
    function deposit() public payable notFrozen {
        balances[msg.sender] += msg.value;
    }

    // withdraw Ether
    function withdraw(uint amount) public notFrozen {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
    }

    // transfer Ether
    function transfer(address to, uint amount) public notFrozen {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        require(!frozen[to], "Receiver frozen");

        balances[msg.sender] -= amount;
        balances[to] += amount;
    }

    // check balance
    function getBalance() public view returns (uint) {
        return balances[msg.sender];
    }

    // freeze account
    function freezeAccount(address user) public onlyOwner {
        frozen[user] = true;
    }
}