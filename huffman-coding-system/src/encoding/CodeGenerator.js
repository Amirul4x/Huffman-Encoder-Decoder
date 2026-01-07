/**
 * CodeGenerator.js
 * 
 * Generates Huffman codes from the Huffman tree.
 */

export class CodeGenerator {
    /**
     * Generate Huffman codes from tree
     * @param {HuffmanNode} root - Root of Huffman tree
     * @returns {Map<string, string>} Map of character to binary code
     */
    static generate(root) {
        const codes = new Map();
        
        if (root === null) {
            return codes;
        }

        // Special case: only one unique character
        if (root.isLeaf()) {
            codes.set(root.char, '0');
            return codes;
        }

        // Traverse tree and generate codes
        this.generateCodesRecursive(root, '', codes);
        
        return codes;
    }

    /**
     * Recursive helper to generate codes
     * @param {HuffmanNode} node - Current node
     * @param {string} code - Current code path
     * @param {Map<string, string>} codes - Codes map to populate
     */
    static generateCodesRecursive(node, code, codes) {
        if (node === null) return;

        // If leaf node, save the code
        if (node.isLeaf()) {
            codes.set(node.char, code);
            return;
        }

        // Traverse left (0) and right (1)
        this.generateCodesRecursive(node.left, code + '0', codes);
        this.generateCodesRecursive(node.right, code + '1', codes);
    }

    /**
     * Print code table
     * @param {Map<string, string>} codes - Huffman codes
     */
    static printCodes(codes) {
        console.log('\nHuffman Codes:');
        console.log('-'.repeat(50));
        console.log('Character\tBinary Code\tLength');
        console.log('-'.repeat(50));

        // Sort by code length for better readability
        const sortedCodes = Array.from(codes.entries()).sort((a, b) => 
            a[1].length - b[1].length
        );

        for (const [char, code] of sortedCodes) {
            const displayChar = char === '\n' ? '\\n' : 
                               char === '\t' ? '\\t' : 
                               char === ' ' ? 'SPACE' : char;
            console.log(`${displayChar}\t\t${code}\t\t${code.length}`);
        }

        console.log('-'.repeat(50));
    }

    /**
     * Calculate average code length
     * @param {Map<string, string>} codes - Huffman codes
     * @param {Map<string, number>} frequencies - Character frequencies
     * @returns {number} Average code length
     */
    static calculateAverageLength(codes, frequencies) {
        let totalBits = 0;
        let totalChars = 0;

        for (const [char, frequency] of frequencies.entries()) {
            const codeLength = codes.get(char).length;
            totalBits += codeLength * frequency;
            totalChars += frequency;
        }

        return totalChars > 0 ? totalBits / totalChars : 0;
    }
}
