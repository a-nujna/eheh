// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

contract Ballot {
    address public chairperson;
    
    enum State {
        Init,
        Register,
        Vote,
        Done
    }
    
    State public state;
    
    struct Voter {
        bool registered;
        bool voted;
    }
    
    struct Proposal {
        uint voterCount;
    }
    
    mapping(address => Voter) public voters;
    Proposal[] public proposals;
    
    modifier onlyChairperson() {
        require(msg.sender == chairperson, "Only the chairperson can perform this operation");
        _;
    }
    
    modifier inState(State _state) {
        require(_state == state, "You are not in the correct state to perform this operation");
        _;
    }
    
    constructor(uint _numProposals) {
        state = State.Init;
        chairperson = msg.sender;
        for (uint i = 0; i < _numProposals; i++) {
            proposals.push(Proposal(0));
        }
    }
    
    function changeState(State _newState) public onlyChairperson inState(State(uint(state))) {
        state = _newState;
    }
    
    function register() public inState(State.Register) {
        require(!voters[msg.sender].registered, "Already registered");
        voters[msg.sender].registered = true;
    }
    
    function vote(uint _proposalIndex) public inState(State.Vote) {
        require(voters[msg.sender].registered, "Not registered");
        require(!voters[msg.sender].voted, "Already voted");
        require(_proposalIndex < proposals.length, "Invalid proposal index");
        
        if (msg.sender == chairperson) {
            proposals[_proposalIndex].voterCount += 2;
        } else {
            proposals[_proposalIndex].voterCount += 1;
        }
        voters[msg.sender].voted = true;
    }
    
    function winningProposal() public view returns (uint) {
        uint maxCount = 0;
        uint winningIndex = 0;
        for (uint i = 0; i < proposals.length; i++) {
            if (proposals[i].voterCount > maxCount) {
                maxCount = proposals[i].voterCount;
                winningIndex = i;
            }
        }
        return winningIndex;
    }
}