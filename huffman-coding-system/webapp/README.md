# Huffman Coding Web Application

## 🌟 Features

### ✅ All Requirements Implemented

**Basic Requirements:**
- ✅ Calculate character frequency from text files
- ✅ Construct Huffman tree
- ✅ Create Huffman codes
- ✅ Encode character files
- ✅ Generate encoded binary files
- ✅ Decode encoded files
- ✅ Regenerate original character files
- ✅ Binary representation of codes

**Advanced Requirements:**
- ✅ Binary representation for encoding
- ✅ Binary-encoded file generation
- ✅ Full-duplex channel support (bidirectional encoding/decoding)

### 🎯 Additional Features

1. **Interactive Web Interface**
   - Beautiful, modern UI with gradient themes
   - Real-time encoding and decoding
   - Drag-and-drop file support

2. **Comprehensive Visualizations**
   - Character frequency analysis table with visual bars
   - Huffman tree structure visualization
   - Complete Huffman code table
   - Binary code preview

3. **Detailed Statistics**
   - Original vs compressed size
   - Compression ratio percentage
   - Bytes saved
   - Average code length
   - Tree height

4. **File Operations**
   - Upload text files for encoding
   - Upload binary files for decoding
   - Download encoded binary files (.bin)
   - Download Huffman code tables (.json)
   - Download decoded text files (.txt)

5. **Verification**
   - Automatic verification of decoded output
   - Visual feedback on decoding success

## 🚀 How to Use

### Method 1: Direct Browser
1. Open `index.html` in any modern web browser
2. No installation or server required!

### Method 2: Local Server (Recommended)
```bash
# Navigate to webapp directory
cd webapp

# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server -p 8000

# Then open: http://localhost:8000
```

## 📝 Usage Guide

### Encoding Process:

1. **Input Text**
   - Type or paste text in the textarea
   - OR upload a text file (.txt)

2. **Click "Encode Text"**
   - System analyzes character frequencies
   - Builds Huffman tree
   - Generates optimal codes
   - Encodes the text

3. **View Results**
   - Frequency analysis table
   - Tree visualization
   - Code table
   - Compression statistics

4. **Download Files**
   - Download encoded binary file (.bin)
   - Download code table (.json)

### Decoding Process:

1. **Upload Encoded File**
   - Click "Select Encoded Binary File"
   - Choose a .bin file created by the encoder

2. **Click "Decode File"**
   - System reads the binary file
   - Reconstructs Huffman tree
   - Decodes the binary data

3. **View Results**
   - Decoded text displayed
   - Verification status
   - Decoding statistics

4. **Download**
   - Download decoded text file (.txt)

## 🔧 Technical Details

### Binary File Format
```
[4 bytes: metadata length]
[N bytes: metadata JSON]
[M bytes: encoded binary data]
```

### Metadata Structure
```json
{
  "tree": {...},           // Serialized Huffman tree
  "originalLength": 1234,  // Original text length
  "padding": 3,            // Padding bits added
  "codes": {...}           // Character to code mapping
}
```

### Algorithm Implementation

1. **Frequency Analysis**: O(n) - counts each character
2. **Tree Construction**: O(n log n) - uses min-heap priority queue
3. **Code Generation**: O(n) - tree traversal
4. **Encoding**: O(n) - replace each character with code
5. **Decoding**: O(m) - traverse tree for each bit (m = encoded bits)

## 📊 Compression Performance

Typical compression ratios for English text:
- **30-50%** for normal text
- **Higher** for repetitive text
- **Lower** for random/diverse text

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📁 File Structure

```
webapp/
├── index.html          # Main HTML page
├── css/
│   └── styles.css     # All styling
└── js/
    ├── huffman.js     # Huffman algorithm
    ├── ui.js          # UI helper functions
    └── app.js         # Main application logic
```

## 🎓 Educational Value

This application demonstrates:
- Greedy algorithms
- Binary trees and heaps
- Data compression techniques
- File I/O operations
- Binary data handling
- Web application development

## 🔐 Full-Duplex Communication

The system supports full-duplex communication by providing:
- Complete encoding system at sending end
- Complete decoding system at receiving end
- Bidirectional capability (can encode and decode)
- Lossless data transmission

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile
- **Modern Gradient Theme**: Beautiful purple gradient
- **Interactive Tables**: Sortable frequency and code tables
- **Visual Progress Bars**: For frequency visualization
- **Loading Animations**: Smooth user experience
- **Error Handling**: Clear error messages

## 📈 Example Use Cases

1. **Text File Compression**: Compress large text files
2. **Data Transmission**: Reduce transmission time
3. **Storage Optimization**: Save disk space
4. **Educational Tool**: Learn Huffman coding
5. **Communication Systems**: Implement in full-duplex channels

## 🏆 Advantages

✅ **Lossless**: No data loss during compression
✅ **Optimal**: Produces optimal prefix codes
✅ **Fast**: Efficient encoding and decoding
✅ **Universal**: Works with any text content
✅ **Visual**: Clear visualization of the process

## ⚠️ Notes

- Best results with non-uniform character distribution
- Binary files include metadata for self-contained decoding
- Tree structure is preserved in encoded file
- Works entirely in the browser (no server needed)

## 📞 Support

For questions or issues:
- Check the console for error messages
- Verify file formats (.txt for encoding, .bin for decoding)
- Ensure modern browser is used

---

**Course Design Project - 5th Semester**
*Huffman Coding/Decoding System for Full-Duplex Communication*
