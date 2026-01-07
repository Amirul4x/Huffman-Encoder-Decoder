/**
 * FrequencyAnalyzer.js
 * 
 * Analyzes text and calculates character frequencies.
 */

export class FrequencyAnalyzer {
    /**
     * Analyze text and return character frequency map
     * @param {string} text - Input text to analyze
     * @returns {Map<string, number>} Map of character to frequency
     */
    static analyze(text) {
        const frequencyMap = new Map();

        // Count frequency of each character
        for (const char of text) {
            frequencyMap.set(char, (frequencyMap.get(char) || 0) + 1);
        }

        return frequencyMap;
    }

    /**
     * Get sorted frequency array
     * @param {string} text - Input text to analyze
     * @returns {Array<{char: string, frequency: number}>} Sorted array
     */
    static getSortedFrequencies(text) {
        const frequencyMap = this.analyze(text);
        const frequencyArray = Array.from(frequencyMap.entries()).map(
            ([char, frequency]) => ({ char, frequency })
        );

        // Sort by frequency (descending)
        frequencyArray.sort((a, b) => b.frequency - a.frequency);

        return frequencyArray;
    }

    /**
     * Print frequency statistics
     * @param {string} text - Input text
     */
    static printStatistics(text) {
        const frequencies = this.getSortedFrequencies(text);
        const totalChars = text.length;

        console.log('\nCharacter Frequency Analysis:');
        console.log('-'.repeat(50));
        console.log('Char\tFrequency\tPercentage');
        console.log('-'.repeat(50));

        for (const { char, frequency } of frequencies) {
            const percentage = ((frequency / totalChars) * 100).toFixed(2);
            const displayChar = char === '\n' ? '\\n' : char === '\t' ? '\\t' : char === ' ' ? 'SPACE' : char;
            console.log(`${displayChar}\t${frequency}\t\t${percentage}%`);
        }

        console.log('-'.repeat(50));
        console.log(`Total characters: ${totalChars}`);
        console.log(`Unique characters: ${frequencies.length}`);
    }
}
