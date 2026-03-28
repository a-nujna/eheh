// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

contract ha{
    enum House {
        SMALL,
        MEDIUM,
        LARGE
    }

    House public Housechoice; 

    constructor() {
        Housechoice = House.SMALL;
    }

    function setLarge() public {
        Housechoice = House.LARGE;
    }

    function getChoice() public view returns(House){
        return Housechoice;
    }
}

