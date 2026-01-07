/**
 * Encoder.js
 * 
 * Encodes text using Huffman codes and writes to binary file.
 */

export class Encoder {
    /**
     * Encode text using Huffman codes
     * @param {string} text - Text to encode
     * @param {Map<string, string>} codes - Huffman codes
     * @returns {string} Encoded binary string
     */
    static encode(text, codes) {
        let encoded = '';

        for (const char of text) {
            const code = codes.get(char);
            if (code === undefined) {
                throw new Error(`No code found for character: '${char}'`);
            }
            encoded += code;
        }

        return encoded;
    }

    /**
     * Convert binary string to buffer
     * @param {string} binaryString - Binary string (0s and 1s)
     * @returns {Buffer} Buffer containing packed bits
     */
    static binaryStringToBuffer(binaryString) {
        // Calculate padding needed
        const padding = (8 - (binaryString.length % 8)) % 8;
        const paddedBinary = binaryString + '0'.repeat(padding);

        // Convert to bytes
        const bytes = [];
        for (let i = 0; i < paddedBinary.length; i += 8) {
            const byte = paddedBinary.substr(i, 8);
            bytes.push(parseInt(byte, 2));
        }

        return Buffer.from(bytes);
    }

    /**
     * Calculate compression ratio
     * @param {number} originalSize - Original size in bytes
     * @param {number} compressedSize - Compressed size in bytes
     * @returns {Object} Compression statistics
     */
    static calculateCompressionStats(originalSize, compressedSize) {
        const ratio = ((1 - compressedSize / originalSize) * 100).toFixed(2);
        const savedBytes = originalSize - compressedSize;

        return {
            originalSize,
            compressedSize,
            savedBytes,
            compressionRatio: ratio
        };
    }

    /**
     * Print compression statistics
     * @param {Object} stats - Compression statistics
     */
    static printStats(stats) {
        console.log('\nCompression Statistics:');
        console.log('-'.repeat(50));
        console.log(`Original Size:     ${stats.originalSize} bytes`);
        console.log(`Compressed Size:   ${stats.compressedSize} bytes`);
        console.log(`Saved:            ${stats.savedBytes} bytes`);
        console.log(`Compression Ratio: ${stats.compressionRatio}%`);
        console.log('-'.repeat(50));
    }
}
