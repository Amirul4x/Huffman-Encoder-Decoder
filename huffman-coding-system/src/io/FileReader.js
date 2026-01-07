/**
 * FileReader.js
 * 
 * Handles reading files from disk.
 */

import fs from 'fs/promises';
import path from 'path';

export class FileReader {
    /**
     * Read text file
     * @param {string} filePath - Path to file
     * @returns {Promise<string>} File content as string
     */
    static async readText(filePath) {
        try {
            const content = await fs.readFile(filePath, 'utf-8');
            return content;
        } catch (error) {
            throw new Error(`Failed to read file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Read binary file
     * @param {string} filePath - Path to file
     * @returns {Promise<Buffer>} File content as buffer
     */
    static async readBinary(filePath) {
        try {
            const buffer = await fs.readFile(filePath);
            return buffer;
        } catch (error) {
            throw new Error(`Failed to read binary file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Read JSON file
     * @param {string} filePath - Path to JSON file
     * @returns {Promise<Object>} Parsed JSON object
     */
    static async readJSON(filePath) {
        try {
            const content = await fs.readFile(filePath, 'utf-8');
            return JSON.parse(content);
        } catch (error) {
            throw new Error(`Failed to read JSON file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Check if file exists
     * @param {string} filePath - Path to file
     * @returns {Promise<boolean>} True if file exists
     */
    static async exists(filePath) {
        try {
            await fs.access(filePath);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Get file size
     * @param {string} filePath - Path to file
     * @returns {Promise<number>} File size in bytes
     */
    static async getSize(filePath) {
        try {
            const stats = await fs.stat(filePath);
            return stats.size;
        } catch (error) {
            throw new Error(`Failed to get file size '${filePath}': ${error.message}`);
        }
    }
}
