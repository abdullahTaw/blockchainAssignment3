class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
    }

    calculateHash() {
      
        return (this.index + this.timestamp + JSON.stringify(this.data) + this.previousHash)
            .split('').reduce((a, b) => a + b.charCodeAt(0), 0)
            .toString();
    }
}


class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
    }

    createGenesisBlock() {
        return new Block(0, new Date().toISOString(), "Genesis Block", "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(newData) {
        const previousBlock = this.getLatestBlock();
        const newBlock = new Block(
            previousBlock.index + 1,
            new Date().toISOString(),
            newData,
            previousBlock.hash
        );
        this.chain.push(newBlock);
        return newBlock;
    }

    isValidChain() {
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const previous = this.chain[i - 1];

            if (current.hash !== current.calculateHash()) return false;
            if (current.previousHash !== previous.hash) return false;
        }
        return true;
    }

    printChain() {
        this.chain.forEach(block => {
            console.log(`Block #${block.index}`);
            console.log(`Timestamp: ${block.timestamp}`);
            console.log(`Data: ${JSON.stringify(block.data)}`);
            console.log(`Previous Hash: ${block.previousHash}`);
            console.log(`Hash: ${block.hash}`);
            console.log('-------------------------');
        });
    }
}


class Node {
    constructor(name) {
        this.name = name;
        this.blockchain = new Blockchain();
    }

    receiveChain(chain) {
        if (chain.length > this.blockchain.chain.length && this.validateChain(chain)) {
            this.blockchain.chain = chain;
            console.log(`${this.name} updated its blockchain`);
        }
    }

    validateChain(chain) {
        for (let i = 1; i < chain.length; i++) {
            const current = chain[i];
            const previous = chain[i - 1];
            if (current.previousHash !== previous.hash) return false;
        }
        return true;
    }
}


const nodeA = new Node("Node A");
const nodeB = new Node("Node B");


nodeA.blockchain.addBlock({ amount: 100, sender: "A", receiver: "B" });


nodeB.receiveChain([...nodeA.blockchain.chain]);

console.log("Node A Blockchain:");
nodeA.blockchain.printChain();

console.log("Node B Blockchain:");
nodeB.blockchain.printChain();
