/**
 * BinaryHandler.js
 * 
 * Handles binary file operations for encoded data.
 * Stores encoded data along with metadata needed for decoding.
 */

import { FileWriter } from './FileWriter.js';
import { FileReader } from './FileReader.js';

export class BinaryHandler {
    /**
     * Write encoded data to binary file
     * Format: [metadata_length][metadata_json][encoded_data]
     * 
     * @param {string} filePath - Output file path
     * @param {Buffer} encodedBuffer - Encoded data buffer
     * @param {Object} metadata - Metadata (tree, codes, etc.)
     */
    static async writeEncodedFile(filePath, encodedBuffer, metadata) {
        try {
            // Serialize metadata to JSON
            const metadataJSON = JSON.stringify(metadata);
            const metadataBuffer = Buffer.from(metadataJSON, 'utf-8');
            
            // Create length header (4 bytes for metadata length)
            const lengthBuffer = Buffer.allocUnsafe(4);
            lengthBuffer.writeUInt32BE(metadataBuffer.length, 0);

            // Combine: [length][metadata][encoded_data]
            const finalBuffer = Buffer.concat([
                lengthBuffer,
                metadataBuffer,
                encodedBuffer
            ]);

            await FileWriter.writeBinary(filePath, finalBuffer);
        } catch (error) {
            throw new Error(`Failed to write encoded file: ${error.message}`);
        }
    }

    /**
     * Read encoded data from binary file
     * 
     * @param {string} filePath - Input file path
     * @returns {Promise<{buffer: Buffer, metadata: Object}>}
     */
    static async readEncodedFile(filePath) {
        try {
            const fileBuffer = await FileReader.readBinary(filePath);

            // Read metadata length (first 4 bytes)
            const metadataLength = fileBuffer.readUInt32BE(0);

            // Extract metadata
            const metadataBuffer = fileBuffer.slice(4, 4 + metadataLength);
            const metadata = JSON.parse(metadataBuffer.toString('utf-8'));

            // Extract encoded data
            const encodedBuffer = fileBuffer.slice(4 + metadataLength);

            return { buffer: encodedBuffer, metadata };
        } catch (error) {
            throw new Error(`Failed to read encoded file: ${error.message}`);
        }
    }

    /**
     * Serialize Huffman tree to JSON
     * @param {HuffmanNode} node - Root node
     * @returns {Object} Serialized tree
     */
    static serializeTree(node) {
        if (node === null) return null;

        return {
            char: node.char,
            frequency: node.frequency,
            left: this.serializeTree(node.left),
            right: this.serializeTree(node.right)
        };
    }

    /**
     * Deserialize Huffman tree from JSON
     * @param {Object} data - Serialized tree
     * @param {Class} HuffmanNode - HuffmanNode class
     * @returns {HuffmanNode} Root node
     */
    static deserializeTree(data, HuffmanNode) {
        if (data === null) return null;

        const node = new HuffmanNode(data.char, data.frequency);
        node.left = this.deserializeTree(data.left, HuffmanNode);
        node.right = this.deserializeTree(data.right, HuffmanNode);

        return node;
    }
}
