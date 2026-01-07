/**
 * HuffmanNode.js
 * 
 * Represents a node in the Huffman tree.
 * Each node contains a character (for leaf nodes) and frequency.
 */

export class HuffmanNode {
    /**
     * Creates a new Huffman tree node
     * @param {string|null} char - Character (null for internal nodes)
     * @param {number} frequency - Frequency/weight of the node
     * @param {HuffmanNode|null} left - Left child node
     * @param {HuffmanNode|null} right - Right child node
     */
    constructor(char = null, frequency = 0, left = null, right = null) {
        this.char = char;
        this.frequency = frequency;
        this.left = left;
        this.right = right;
    }

    /**
     * Check if this node is a leaf node
     * @returns {boolean} True if leaf node (no children)
     */
    isLeaf() {
        return this.left === null && this.right === null;
    }

    /**
     * Compare this node with another (for priority queue)
     * @param {HuffmanNode} other - Another node to compare
     * @returns {number} Negative if this < other, positive if this > other
     */
    compareTo(other) {
        return this.frequency - other.frequency;
    }

    /**
     * Convert node to string representation
     * @returns {string} String representation
     */
    toString() {
        if (this.isLeaf()) {
            return `[Char: '${this.char}', Freq: ${this.frequency}]`;
        }
        return `[Internal Node, Freq: ${this.frequency}]`;
    }
}
