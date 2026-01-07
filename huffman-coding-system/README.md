# Huffman Coding/Decoding System

A complete implementation of Huffman coding algorithm for data compression and transmission.

## Project Description

This system implements Huffman coding for efficient data transmission over a full-duplex channel. It provides both encoding and decoding capabilities to compress text files using optimal binary representation.

## Features

- **Character Frequency Analysis**: Calculates frequency of each character in input files
- **Huffman Tree Construction**: Builds optimal binary tree for encoding
- **Binary Encoding**: Encodes text files to compressed binary format
- **Binary Decoding**: Decodes compressed files back to original text
- **Code Table Generation**: Creates and stores Huffman code tables

## Project Structure

```
huffman-coding-system/
├── src/
│   ├── core/               # Core Huffman algorithm components
│   │   ├── HuffmanTree.js        # Huffman tree construction
│   │   ├── HuffmanNode.js        # Node class for the tree
│   │   └── FrequencyAnalyzer.js  # Character frequency calculation
│   ├── encoding/           # Encoding logic
│   │   ├── Encoder.js            # Main encoding functionality
│   │   └── CodeGenerator.js      # Huffman code generation
│   ├── decoding/           # Decoding logic
│   │   └── Decoder.js            # Main decoding functionality
│   ├── io/                 # File I/O operations
│   │   ├── FileReader.js         # Read input files
│   │   ├── FileWriter.js         # Write output files
│   │   └── BinaryHandler.js      # Binary file operations
│   └── utils/              # Utility functions
│       ├── PriorityQueue.js      # Priority queue for tree construction
│       └── Helper.js             # Helper utilities
├── data/
│   ├── input/              # Place input text files here
│   ├── encoded/            # Encoded binary files
│   ├── decoded/            # Decoded output files
│   └── codes/              # Huffman code tables
├── tests/
│   └── sample.txt          # Test data
├── main.js                 # Main entry point
└── package.json            # Project configuration
```

## Installation

```bash
npm install
```

## Usage

### Encoding a file:
```bash
node main.js encode <input-file> <output-file>
```

### Decoding a file:
```bash
node main.js decode <encoded-file> <output-file>
```

### Example:
```bash
# Encode
node main.js encode data/input/sample.txt data/encoded/sample.bin

# Decode
node main.js decode data/encoded/sample.bin data/decoded/output.txt
```

## How It Works

1. **Frequency Analysis**: Reads the input file and counts occurrence of each character
2. **Tree Construction**: Builds a Huffman tree using a priority queue (min-heap)
3. **Code Generation**: Traverses the tree to generate binary codes for each character
4. **Encoding**: Replaces each character with its Huffman code and writes to binary file
5. **Decoding**: Reads binary file and uses the tree to reconstruct original text

## Requirements

- Node.js (v12 or higher)
- English text files for testing

## Test Data

Place your English text files in the `data/input/` directory for testing.

## Advanced Features

- Binary representation of codes
- Efficient binary file handling
- Code table persistence
- Compression ratio calculation

## Author

Course Design Project - 5th Semester

## License

MIT
