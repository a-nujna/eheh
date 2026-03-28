// SPDX-License-Identifier: UNLICENSED
pragma solidity^0.8.0;

contract reverse{
    function reversenum(uint n) public pure returns(uint){
        uint reversed = 0;
        while(n>0){
        uint digit = n%10;
        reversed = reversed*10+digit;
        n=n/10;
    }
    return reversed;
    }
}