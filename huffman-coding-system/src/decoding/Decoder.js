/**
 * Decoder.js
 * 
 * Decodes binary data back to text using Huffman tree.
 */

export class Decoder {
    /**
     * Decode binary string using Huffman tree
     * @param {string} binaryString - Encoded binary string
     * @param {HuffmanNode} root - Root of Huffman tree
     * @param {number} originalLength - Original text length
     * @returns {string} Decoded text
     */
    static decode(binaryString, root, originalLength) {
        if (root === null) {
            throw new Error('Cannot decode with null tree root');
        }

        let decoded = '';
        let currentNode = root;
        let charCount = 0;

        // Special case: only one unique character
        if (root.isLeaf()) {
            return root.char.repeat(originalLength);
        }

        // Traverse tree following binary string
        for (const bit of binaryString) {
            // Stop if we've decoded all characters
            if (charCount >= originalLength) {
                break;
            }

            // Navigate tree: 0 = left, 1 = right
            currentNode = bit === '0' ? currentNode.left : currentNode.right;

            // If we reach a leaf, we've found a character
            if (currentNode.isLeaf()) {
                decoded += currentNode.char;
                charCount++;
                currentNode = root; // Reset to root for next character
            }
        }

        return decoded;
    }

    /**
     * Convert buffer to binary string
     * @param {Buffer} buffer - Buffer containing packed bits
     * @returns {string} Binary string
     */
    static bufferToBinaryString(buffer) {
        let binaryString = '';

        for (const byte of buffer) {
            // Convert each byte to 8-bit binary string
            binaryString += byte.toString(2).padStart(8, '0');
        }

        return binaryString;
    }

    /**
     * Verify decoded text matches original
     * @param {string} original - Original text
     * @param {string} decoded - Decoded text
     * @returns {boolean} True if texts match
     */
    static verify(original, decoded) {
        if (original.length !== decoded.length) {
            console.error(`Length mismatch: original=${original.length}, decoded=${decoded.length}`);
            return false;
        }

        for (let i = 0; i < original.length; i++) {
            if (original[i] !== decoded[i]) {
                console.error(`Mismatch at position ${i}: original='${original[i]}', decoded='${decoded[i]}'`);
                return false;
            }
        }

        return true;
    }

    /**
     * Print decoding statistics
     * @param {number} encodedSize - Encoded size in bytes
     * @param {number} decodedSize - Decoded size in bytes
     */
    static printStats(encodedSize, decodedSize) {
        console.log('\nDecoding Statistics:');
        console.log('-'.repeat(50));
        console.log(`Encoded Size:  ${encodedSize} bytes`);
        console.log(`Decoded Size:  ${decodedSize} bytes`);
        console.log('-'.repeat(50));
    }
}
