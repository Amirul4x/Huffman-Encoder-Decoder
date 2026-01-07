import { FrequencyAnalyzer } from './src/core/FrequencyAnalyzer.js';
import { HuffmanTree } from './src/core/HuffmanTree.js';
import { CodeGenerator } from './src/encoding/CodeGenerator.js';
import { Encoder } from './src/encoding/Encoder.js';
import { Decoder } from './src/decoding/Decoder.js';
import { FileReader } from './src/io/FileReader.js';
import { FileWriter } from './src/io/FileWriter.js';

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0];
const inputFile = args[1];
const outputFile = args[2];

async function main() {
    try {
        if (!command || !inputFile || !outputFile) {
            printUsage();
            process.exit(1);
        }

        console.log('='.repeat(60));
        console.log('   HUFFMAN CODING/DECODING SYSTEM');
        console.log('='.repeat(60));

        if (command === 'encode') {
            await encodeFile(inputFile, outputFile);
        } else if (command === 'decode') {
            await decodeFile(inputFile, outputFile);
        } else {
            console.error(`Unknown command: ${command}`);
            printUsage();
            process.exit(1);
        }

    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

async function encodeFile(inputPath, outputPath) {
    console.log('\n[ENCODING MODE]');
    console.log(`Input:  ${inputPath}`);
    console.log(`Output: ${outputPath}`);
    console.log('-'.repeat(60));

    console.log('\nEncoding process:');
    
    // 1. Read input file
    console.log('[1/6] Reading input file...');
    const text = await FileReader.readText(inputPath);
    const originalSize = Buffer.byteLength(text, 'utf-8');
    console.log(`      ✓ Read ${text.length} characters (${originalSize} bytes)`);

    // 2. Analyze character frequencies
    console.log('[2/6] Analyzing character frequencies...');
    const frequencyMap = FrequencyAnalyzer.analyze(text);
    console.log(`      ✓ Found ${frequencyMap.size} unique characters`);
    FrequencyAnalyzer.printStatistics(text);

    // 3. Build Huffman tree
    console.log('[3/6] Building Huffman tree...');
    const root = HuffmanTree.build(frequencyMap);
    const treeHeight = HuffmanTree.getHeight(root);
    console.log(`      ✓ Tree built successfully (height: ${treeHeight})`);

    // 4. Generate Huffman codes
    console.log('[4/6] Generating Huffman codes...');
    const codes = CodeGenerator.generate(root);
    const avgLength = CodeGenerator.calculateAverageLength(codes, frequencyMap);
    console.log(`      ✓ Generated codes for ${codes.size} characters`);
    console.log(`      ✓ Average code length: ${avgLength.toFixed(2)} bits`);
    CodeGenerator.printCodes(codes);

    // 5. Encode file
    console.log('[5/6] Encoding data...');
    const encodedBinary = Encoder.encode(text, codes);
    const padding = (8 - (encodedBinary.length % 8)) % 8;
    const encodedBuffer = Encoder.binaryStringToBuffer(encodedBinary);
    console.log(`      ✓ Encoded to ${encodedBinary.length} bits (${encodedBuffer.length} bytes)`);

    // 6. Write binary output
    console.log('[6/6] Writing binary output...');
    const BinaryHandler = (await import('./src/io/BinaryHandler.js')).BinaryHandler;
    const metadata = {
        tree: BinaryHandler.serializeTree(root),
        originalLength: text.length,
        padding: padding,
        codes: Object.fromEntries(codes)
    };
    await BinaryHandler.writeEncodedFile(outputPath, encodedBuffer, metadata);
    
    // Save codes to separate file for inspection
    const codesPath = outputPath.replace(/\.[^.]+$/, '.codes.json');
    await FileWriter.writeJSON(codesPath, metadata.codes);
    console.log(`      ✓ Written to ${outputPath}`);
    console.log(`      ✓ Codes saved to ${codesPath}`);

    // Display statistics
    const compressedSize = await FileReader.getSize(outputPath);
    const stats = Encoder.calculateCompressionStats(originalSize, encodedBuffer.length);
    Encoder.printStats(stats);
    
    console.log('\n✓ Encoding completed successfully!');
}

async function decodeFile(inputPath, outputPath) {
    console.log('\n[DECODING MODE]');
    console.log(`Input:  ${inputPath}`);
    console.log(`Output: ${outputPath}`);
    console.log('-'.repeat(60));

    console.log('\nDecoding process:');

    // 1. Read encoded binary file
    console.log('[1/4] Reading encoded file...');
    const BinaryHandler = (await import('./src/io/BinaryHandler.js')).BinaryHandler;
    const { buffer, metadata } = await BinaryHandler.readEncodedFile(inputPath);
    const encodedSize = await FileReader.getSize(inputPath);
    console.log(`      ✓ Read ${buffer.length} bytes of encoded data`);

    // 2. Reconstruct Huffman tree
    console.log('[2/4] Reconstructing Huffman tree...');
    const { HuffmanNode } = await import('./src/core/HuffmanNode.js');
    const root = BinaryHandler.deserializeTree(metadata.tree, HuffmanNode);
    console.log(`      ✓ Tree reconstructed successfully`);

    // 3. Decode binary data
    console.log('[3/4] Decoding binary data...');
    const binaryString = Decoder.bufferToBinaryString(buffer);
    const decodedText = Decoder.decode(binaryString, root, metadata.originalLength);
    console.log(`      ✓ Decoded ${decodedText.length} characters`);

    // 4. Write output file
    console.log('[4/4] Writing output file...');
    await FileWriter.writeText(outputPath, decodedText);
    const decodedSize = await FileReader.getSize(outputPath);
    console.log(`      ✓ Written to ${outputPath}`);

    // Display statistics
    Decoder.printStats(encodedSize, decodedSize);
    
    console.log('\n✓ Decoding completed successfully!');
}

function printUsage() {
    console.log('\nUsage:');
    console.log('  Encode: node main.js encode <input-file> <output-file>');
    console.log('  Decode: node main.js decode <encoded-file> <output-file>');
    console.log('\nExamples:');
    console.log('  node main.js encode data/input/sample.txt data/encoded/sample.bin');
    console.log('  node main.js decode data/encoded/sample.bin data/decoded/output.txt');
}

// Run the main function
main();
