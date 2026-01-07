/**
 * FileWriter.js
 * 
 * Handles writing files to disk.
 */

import fs from 'fs/promises';
import path from 'path';

export class FileWriter {
    /**
     * Write text file
     * @param {string} filePath - Path to file
     * @param {string} content - Content to write
     */
    static async writeText(filePath, content) {
        try {
            // Ensure directory exists
            await this.ensureDirectory(path.dirname(filePath));
            await fs.writeFile(filePath, content, 'utf-8');
        } catch (error) {
            throw new Error(`Failed to write file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Write binary file
     * @param {string} filePath - Path to file
     * @param {Buffer} buffer - Buffer to write
     */
    static async writeBinary(filePath, buffer) {
        try {
            // Ensure directory exists
            await this.ensureDirectory(path.dirname(filePath));
            await fs.writeFile(filePath, buffer);
        } catch (error) {
            throw new Error(`Failed to write binary file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Write JSON file
     * @param {string} filePath - Path to file
     * @param {Object} data - Data to write
     * @param {boolean} pretty - Pretty print JSON
     */
    static async writeJSON(filePath, data, pretty = true) {
        try {
            // Ensure directory exists
            await this.ensureDirectory(path.dirname(filePath));
            const json = pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
            await fs.writeFile(filePath, json, 'utf-8');
        } catch (error) {
            throw new Error(`Failed to write JSON file '${filePath}': ${error.message}`);
        }
    }

    /**
     * Ensure directory exists
     * @param {string} dirPath - Directory path
     */
    static async ensureDirectory(dirPath) {
        try {
            await fs.mkdir(dirPath, { recursive: true });
        } catch (error) {
            throw new Error(`Failed to create directory '${dirPath}': ${error.message}`);
        }
    }

    /**
     * Delete file
     * @param {string} filePath - Path to file
     */
    static async delete(filePath) {
        try {
            await fs.unlink(filePath);
        } catch (error) {
            throw new Error(`Failed to delete file '${filePath}': ${error.message}`);
        }
    }
}
