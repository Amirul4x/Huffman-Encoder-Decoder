/**
 * HuffmanTree.js
 * 
 * Constructs a Huffman tree from character frequencies.
 */

import { HuffmanNode } from './HuffmanNode.js';
import { PriorityQueue } from '../utils/PriorityQueue.js';

export class HuffmanTree {
    /**
     * Build Huffman tree from frequency map
     * @param {Map<string, number>} frequencyMap - Character frequencies
     * @returns {HuffmanNode} Root node of the Huffman tree
     */
    static build(frequencyMap) {
        if (frequencyMap.size === 0) {
            throw new Error('Cannot build tree from empty frequency map');
        }

        // Create priority queue (min-heap)
        const pq = new PriorityQueue((a, b) => a.frequency - b.frequency);

        // Create leaf nodes and add to priority queue
        for (const [char, frequency] of frequencyMap.entries()) {
            pq.enqueue(new HuffmanNode(char, frequency));
        }

        // Special case: only one unique character
        if (pq.size() === 1) {
            const node = pq.dequeue();
            return new HuffmanNode(null, node.frequency, node, null);
        }

        // Build tree bottom-up
        while (pq.size() > 1) {
            // Remove two nodes with minimum frequency
            const left = pq.dequeue();
            const right = pq.dequeue();

            // Create internal node with combined frequency
            const parent = new HuffmanNode(
                null,
                left.frequency + right.frequency,
                left,
                right
            );

            // Add back to priority queue
            pq.enqueue(parent);
        }

        // Return root node
        return pq.dequeue();
    }

    /**
     * Print tree structure (for debugging)
     * @param {HuffmanNode} node - Current node
     * @param {string} prefix - Prefix for visualization
     * @param {boolean} isLeft - Is this a left child?
     */
    static printTree(node, prefix = '', isLeft = true) {
        if (node === null) return;

        console.log(prefix + (isLeft ? '├── ' : '└── ') + node.toString());

        if (!node.isLeaf()) {
            this.printTree(node.left, prefix + (isLeft ? '│   ' : '    '), true);
            this.printTree(node.right, prefix + (isLeft ? '│   ' : '    '), false);
        }
    }

    /**
     * Calculate tree height
     * @param {HuffmanNode} node - Root node
     * @returns {number} Height of the tree
     */
    static getHeight(node) {
        if (node === null || node.isLeaf()) return 0;
        return 1 + Math.max(
            this.getHeight(node.left),
            this.getHeight(node.right)
        );
    }
}
