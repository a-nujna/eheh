// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

contract balanceContract {
    mapping(address => uint256) private balances;

    function updateBalance(uint256 _bal) public{
        balances[msg.sender] = _bal;
    }

    function checkBalance(address user) public view returns(uint256){
        require(user==msg.sender,"You are not the owner!");
        return balances[user];
    }
}
