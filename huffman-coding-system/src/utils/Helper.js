/**
 * Helper.js
 * 
 * Utility helper functions.
 */

export class Helper {
    /**
     * Format bytes to human readable string
     * @param {number} bytes - Number of bytes
     * @returns {string} Formatted string
     */
    static formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * Measure execution time
     * @param {Function} fn - Function to measure
     * @returns {Promise<{result: *, duration: number}>}
     */
    static async measureTime(fn) {
        const start = Date.now();
        const result = await fn();
        const duration = Date.now() - start;
        return { result, duration };
    }

    /**
     * Print execution time
     * @param {string} label - Label for the operation
     * @param {number} duration - Duration in milliseconds
     */
    static printTime(label, duration) {
        console.log(`${label}: ${duration}ms (${(duration / 1000).toFixed(2)}s)`);
    }

    /**
     * Convert Map to object for JSON serialization
     * @param {Map} map - Map to convert
     * @returns {Object} Plain object
     */
    static mapToObject(map) {
        const obj = {};
        for (const [key, value] of map.entries()) {
            obj[key] = value;
        }
        return obj;
    }

    /**
     * Convert object to Map
     * @param {Object} obj - Object to convert
     * @returns {Map} Map
     */
    static objectToMap(obj) {
        const map = new Map();
        for (const [key, value] of Object.entries(obj)) {
            map.set(key, value);
        }
        return map;
    }

    /**
     * Create progress bar
     * @param {number} current - Current progress
     * @param {number} total - Total items
     * @param {number} width - Bar width
     * @returns {string} Progress bar string
     */
    static createProgressBar(current, total, width = 40) {
        const percentage = (current / total) * 100;
        const filled = Math.floor((width * current) / total);
        const empty = width - filled;
        
        const bar = '█'.repeat(filled) + '░'.repeat(empty);
        return `[${bar}] ${percentage.toFixed(1)}%`;
    }
}
