// SPDX-License-Identifier:UNLICENSED
pragma  solidity ^0.8.0;

contract evenArr{
    function even(uint[] memory arr, uint length) public pure returns(uint[] memory){
        for (uint i=0;i<length;i++){
            arr[i] = arr[i]*2;
        }
        return arr;
    }
}

