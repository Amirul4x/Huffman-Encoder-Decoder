/**
 * Huffman Coding Algorithm Implementation
 * Complete implementation for web application
 */

class HuffmanNode {
    constructor(char = null, frequency = 0, left = null, right = null) {
        this.char = char;
        this.frequency = frequency;
        this.left = left;
        this.right = right;
    }

    isLeaf() {
        return this.left === null && this.right === null;
    }
}

class PriorityQueue {
    constructor() {
        this.heap = [];
    }

    enqueue(node) {
        this.heap.push(node);
        this.bubbleUp(this.heap.length - 1);
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const min = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.bubbleDown(0);
        }
        return min;
    }

    bubbleUp(index) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[index].frequency >= this.heap[parentIndex].frequency) break;
            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
            index = parentIndex;
        }
    }

    bubbleDown(index) {
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            let smallest = index;

            if (left < this.heap.length && this.heap[left].frequency < this.heap[smallest].frequency) {
                smallest = left;
            }
            if (right < this.heap.length && this.heap[right].frequency < this.heap[smallest].frequency) {
                smallest = right;
            }
            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    size() {
        return this.heap.length;
    }
}

class HuffmanCoding {
    constructor() {
        this.root = null;
        this.codes = new Map();
        this.frequencyMap = new Map();
        this.encodedData = null;
        this.originalText = '';
    }

    // Analyze character frequencies
    analyzeFrequency(text) {
        this.originalText = text;
        this.frequencyMap.clear();
        
        for (const char of text) {
            this.frequencyMap.set(char, (this.frequencyMap.get(char) || 0) + 1);
        }
        
        return this.frequencyMap;
    }

    // Build Huffman tree
    buildTree() {
        if (this.frequencyMap.size === 0) {
            throw new Error('Frequency map is empty');
        }

        const pq = new PriorityQueue();

        // Create leaf nodes
        for (const [char, frequency] of this.frequencyMap.entries()) {
            pq.enqueue(new HuffmanNode(char, frequency));
        }

        // Special case: only one unique character
        if (pq.size() === 1) {
            const node = pq.dequeue();
            this.root = new HuffmanNode(null, node.frequency, node, null);
            return this.root;
        }

        // Build tree
        while (pq.size() > 1) {
            const left = pq.dequeue();
            const right = pq.dequeue();
            const parent = new HuffmanNode(null, left.frequency + right.frequency, left, right);
            pq.enqueue(parent);
        }

        this.root = pq.dequeue();
        return this.root;
    }

    // Generate Huffman codes
    generateCodes() {
        this.codes.clear();
        
        if (this.root === null) {
            throw new Error('Tree not built');
        }

        // Special case: only one unique character
        if (this.root.isLeaf()) {
            this.codes.set(this.root.char, '0');
            return this.codes;
        }

        this._generateCodesRecursive(this.root, '');
        return this.codes;
    }

    _generateCodesRecursive(node, code) {
        if (node === null) return;

        if (node.isLeaf()) {
            this.codes.set(node.char, code);
            return;
        }

        this._generateCodesRecursive(node.left, code + '0');
        this._generateCodesRecursive(node.right, code + '1');
    }

    // Encode text
    encode(text) {
        if (this.codes.size === 0) {
            throw new Error('Codes not generated');
        }

        let encoded = '';
        for (const char of text) {
            const code = this.codes.get(char);
            if (code === undefined) {
                throw new Error(`No code found for character: '${char}'`);
            }
            encoded += code;
        }

        this.encodedData = encoded;
        return encoded;
    }

    // Convert binary string to bytes
    binaryToBytes(binaryString) {
        const padding = (8 - (binaryString.length % 8)) % 8;
        const paddedBinary = binaryString + '0'.repeat(padding);
        
        const bytes = [];
        for (let i = 0; i < paddedBinary.length; i += 8) {
            const byte = paddedBinary.substring(i, i + 8);
            bytes.push(parseInt(byte, 2));
        }

        return { bytes: new Uint8Array(bytes), padding };
    }

    // Decode binary string
    decode(binaryString, originalLength) {
        if (this.root === null) {
            throw new Error('Tree not available for decoding');
        }

        let decoded = '';
        let currentNode = this.root;
        let charCount = 0;

        // Special case: only one unique character
        if (this.root.isLeaf()) {
            return this.root.char.repeat(originalLength);
        }

        for (const bit of binaryString) {
            if (charCount >= originalLength) break;

            currentNode = bit === '0' ? currentNode.left : currentNode.right;

            if (currentNode.isLeaf()) {
                decoded += currentNode.char;
                charCount++;
                currentNode = this.root;
            }
        }

        return decoded;
    }

    // Convert bytes to binary string
    bytesToBinary(bytes) {
        let binaryString = '';
        for (const byte of bytes) {
            binaryString += byte.toString(2).padStart(8, '0');
        }
        return binaryString;
    }

    // Serialize tree to JSON
    serializeTree(node = this.root) {
        if (node === null) return null;
        return {
            char: node.char,
            frequency: node.frequency,
            left: this.serializeTree(node.left),
            right: this.serializeTree(node.right)
        };
    }

    // Deserialize tree from JSON
    deserializeTree(data) {
        if (data === null) return null;
        
        const node = new HuffmanNode(data.char, data.frequency);
        node.left = this.deserializeTree(data.left);
        node.right = this.deserializeTree(data.right);
        
        return node;
    }

    // Get tree height
    getTreeHeight(node = this.root) {
        if (node === null || node.isLeaf()) return 0;
        return 1 + Math.max(this.getTreeHeight(node.left), this.getTreeHeight(node.right));
    }

    // Get tree visualization
    getTreeVisualization(node = this.root, prefix = '', isLeft = true) {
        if (node === null) return '';

        let result = prefix + (isLeft ? '├── ' : '└── ');
        
        if (node.isLeaf()) {
            const displayChar = this._getDisplayChar(node.char);
            result += `[${displayChar}] (${node.frequency})\n`;
        } else {
            result += `[*] (${node.frequency})\n`;
        }

        if (!node.isLeaf()) {
            result += this.getTreeVisualization(node.left, prefix + (isLeft ? '│   ' : '    '), true);
            result += this.getTreeVisualization(node.right, prefix + (isLeft ? '│   ' : '    '), false);
        }

        return result;
    }

    // Get display character
    _getDisplayChar(char) {
        if (char === '\n') return '\\n';
        if (char === '\t') return '\\t';
        if (char === ' ') return 'SPACE';
        return char;
    }

    // Calculate statistics
    calculateStats() {
        const originalBits = this.originalText.length * 8;
        const encodedBits = this.encodedData.length;
        const compressionRatio = ((1 - encodedBits / originalBits) * 100).toFixed(2);
        
        const avgCodeLength = this.codes.size > 0 
            ? Array.from(this.codes.values()).reduce((sum, code) => sum + code.length, 0) / this.codes.size 
            : 0;

        return {
            originalSize: this.originalText.length,
            originalBits: originalBits,
            encodedBits: encodedBits,
            encodedBytes: Math.ceil(encodedBits / 8),
            compressionRatio: compressionRatio,
            uniqueChars: this.frequencyMap.size,
            avgCodeLength: avgCodeLength.toFixed(2),
            treeHeight: this.getTreeHeight()
        };
    }

    // Get sorted frequencies
    getSortedFrequencies() {
        return Array.from(this.frequencyMap.entries())
            .map(([char, frequency]) => ({ char, frequency }))
            .sort((a, b) => b.frequency - a.frequency);
    }

    // Get sorted codes
    getSortedCodes() {
        return Array.from(this.codes.entries())
            .map(([char, code]) => ({ char, code, length: code.length }))
            .sort((a, b) => a.length - b.length);
    }
}

// Export for use in other files
window.HuffmanCoding = HuffmanCoding;
