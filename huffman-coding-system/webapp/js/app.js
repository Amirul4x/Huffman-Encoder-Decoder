/**
 * Main Application Logic
 * Iteration 4: Refined Professional Light Mode
 */

// Global state
let huffman = null;
let currentEncodedData = null;
let currentOriginalText = null;

const SAMPLE_TEXT = `Hello, World! This is a sample text file for testing the Huffman coding system.
The quick brown fox jumps over the lazy dog.
Huffman coding is a lossless data compression algorithm.
It uses variable-length codes for different characters based on their frequency.
Characters that appear more frequently get shorter codes.
This is an efficient way to compress text data.`;
// DOM Elements
const elements = {
  modeBtns: document.querySelectorAll(".mode-btn"),
  encodeSection: document.getElementById("encode-section"),
  decodeSection: document.getElementById("decode-section"),

  inputText: document.getElementById("input-text"),
  fileUpload: document.getElementById("file-upload"),
  loadSampleBtn: document.getElementById("load-sample-btn"),
  encodeBtn: document.getElementById("encode-btn"),
  encodeResults: document.getElementById("encode-results"),
  inputLength: document.getElementById("input-length"),

  encodedFileUpload: document.getElementById("encoded-file-upload"),
  encodedFileName: document.getElementById("encoded-file-name"),
  decodeBtn: document.getElementById("decode-btn"),
  decodeResults: document.getElementById("decode-results"),
  decodedText: document.getElementById("decoded-text"),

  downloadEncoded: document.getElementById("download-encoded"),
  downloadCodes: document.getElementById("download-codes"),
  downloadDecoded: document.getElementById("download-decoded"),
  copyBinary: document.getElementById("copy-binary"),
};

// Initialize application
function init() {
  setupEventListeners();
  updateCounters();
}

// Setup event listeners
function setupEventListeners() {
  // Mode switching
  elements.modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });

  // Input text counters
  elements.inputText.addEventListener("input", updateCounters);

  // File upload for encoding
  elements.fileUpload.addEventListener("change", handleFileUpload);

  // Load sample text button
  elements.loadSampleBtn.addEventListener("click", loadSampleText);

  // Encode button
  elements.encodeBtn.addEventListener("click", handleEncode);

  // File upload for decoding
  elements.encodedFileUpload.addEventListener(
    "change",
    handleEncodedFileUpload
  );

  // Decode button
  elements.decodeBtn.addEventListener("click", handleDecode);

  // Download / Copy buttons
  elements.downloadEncoded.addEventListener("click", downloadEncodedFile);
  elements.downloadCodes.addEventListener("click", downloadCodesFile);
  elements.downloadDecoded.addEventListener("click", downloadDecodedFile);

  if (elements.copyBinary) {
    elements.copyBinary.addEventListener("click", copyBinaryToClipboard);
  }
}

function updateCounters() {
  if (elements.inputLength) {
    elements.inputLength.textContent =
      elements.inputText.value.length.toLocaleString();
  }
}

// Switch between encode and decode modes
function switchMode(mode) {
  const isEncode = mode === "encode";

  elements.modeBtns.forEach((btn) => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle("active", isActive);
    btn.classList.toggle("bg-gradient-primary", isActive);
    btn.classList.toggle("text-white", isActive);
    btn.classList.toggle("shadow-glow", isActive);
    btn.classList.toggle("text-primary-600", !isActive);
    btn.classList.toggle("hover:text-primary-700", !isActive);
    btn.classList.toggle("hover:bg-primary-50", !isActive);
    btn.classList.toggle("font-semibold", isActive);
    btn.classList.toggle("font-medium", !isActive);
  });

  const encodeSec = elements.encodeSection;
  const decodeSec = elements.decodeSection;

  if (isEncode) {
    decodeSec.classList.add("opacity-0", "translate-y-4");
    setTimeout(() => {
      decodeSec.classList.add("hidden");
      encodeSec.classList.remove("hidden");
      requestAnimationFrame(() => {
        encodeSec.classList.remove("opacity-0", "translate-y-4");
        encodeSec.classList.add("opacity-100", "translate-y-0");
      });
    }, 300);
  } else {
    encodeSec.classList.add("opacity-0", "translate-y-4");
    setTimeout(() => {
      encodeSec.classList.add("hidden");
      decodeSec.classList.remove("hidden");
      requestAnimationFrame(() => {
        decodeSec.classList.remove("opacity-0", "translate-y-4");
        decodeSec.classList.add("opacity-100", "translate-y-0");
      });
    }, 300);
  }
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const fileNameEl = document.getElementById("file-label-text");
  if (fileNameEl) {
    fileNameEl.textContent = `Attached: ${file.name}`;
    fileNameEl.classList.add("text-primary-600");
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    elements.inputText.value = event.target.result;
    updateCounters();
  };
  reader.readAsText(file);
}

function loadSampleText() {
  elements.inputText.value = SAMPLE_TEXT;
  updateCounters();
  UI.showSuccess("Sample text loaded.");
}

async function handleEncode() {
  const text = elements.inputText.value.trim();

  if (!text) {
    UI.showError(
      "Input buffer is empty. Please enter text or upload a document."
    );
    return;
  }

  UI.showLoading();

  try {
    await new Promise((resolve) => setTimeout(resolve, 400));

    huffman = new HuffmanCoding();
    currentOriginalText = text;

    huffman.analyzeFrequency(text);
    const frequencies = huffman.getSortedFrequencies();

    huffman.buildTree();
    const treeVisualization = huffman.getTreeVisualization();

    huffman.generateCodes();
    const codes = huffman.getSortedCodes();

    const encodedBinary = huffman.encode(text);
    const { bytes, padding } = huffman.binaryToBytes(encodedBinary);

    currentEncodedData = {
      binaryString: encodedBinary,
      bytes: bytes,
      padding: padding,
      metadata: {
        tree: huffman.serializeTree(),
        originalLength: text.length,
        padding: padding,
        codes: Object.fromEntries(huffman.codes),
      },
    };

    const stats = huffman.calculateStats();

    // Render Pipeline
    UI.displayFrequencyStats(stats);
    UI.displayTreeInfo(stats);
    UI.displayTreeVisualization(treeVisualization);
    UI.displayFrequencyTable(frequencies);
    UI.displayCodesTable(codes);
    UI.displayCompressionStats(stats);
    UI.displayBinaryPreview(encodedBinary);

    // Dynamic Viewport Alignment
    const resultsPanel = document.getElementById("encode-results");
    if (resultsPanel) {
      resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    UI.showSuccess("Optimization cycle complete.");
  } catch (error) {
    UI.showError(`Execution Fault: ${error.message}`);
    console.error(error);
  } finally {
    UI.hideLoading();
  }
}

function copyBinaryToClipboard() {
  if (!currentEncodedData) return;
  navigator.clipboard.writeText(currentEncodedData.binaryString);

  const btn = elements.copyBinary;
  const originalHtml = btn.innerHTML;
  btn.innerHTML = "✓ Copied";
  btn.classList.replace("text-primary-600", "text-emerald-600");

  setTimeout(() => {
    btn.innerHTML = originalHtml;
    btn.classList.replace("text-emerald-600", "text-primary-600");
  }, 2500);
}

function downloadEncodedFile() {
  if (!currentEncodedData) return;

  try {
    const metadataStr = JSON.stringify(currentEncodedData.metadata);
    const metadataBytes = new TextEncoder().encode(metadataStr);
    const metadataLength = metadataBytes.length;

    const buffer = new ArrayBuffer(
      4 + metadataLength + currentEncodedData.bytes.length
    );
    const view = new DataView(buffer);
    view.setUint32(0, metadataLength, false);

    const uint8View = new Uint8Array(buffer);
    uint8View.set(metadataBytes, 4);
    uint8View.set(currentEncodedData.bytes, 4 + metadataLength);

    const blob = new Blob([buffer], { type: "application/octet-stream" });
    downloadBlob(blob, "encoded-data.bin");
  } catch (error) {
    UI.showError(`Export Cycle Fault: ${error.message}`);
  }
}

function downloadCodesFile() {
  if (!currentEncodedData) return;

  const codesData = {
    codes: currentEncodedData.metadata.codes,
    statistics: huffman.calculateStats(),
    timestamp: new Date().toISOString(),
  };

  const blob = new Blob([JSON.stringify(codesData, null, 2)], {
    type: "application/json",
  });
  downloadBlob(blob, "huffman-code.json");
}

function handleEncodedFileUpload(e) {
  const file = e.target.files[0];
  if (!file) {
    elements.decodeBtn.disabled = true;
    return;
  }

  elements.encodedFileName.textContent = file.name;
  elements.encodedFileName.classList.remove("hidden");
  elements.decodeBtn.disabled = false;

  window.encodedFile = file;
}

async function handleDecode() {
  if (!window.encodedFile) {
    UI.showError("Inbound stream not found. Please attach packet.");
    return;
  }

  UI.showLoading();

  try {
    const arrayBuffer = await window.encodedFile.arrayBuffer();

    if (arrayBuffer.byteLength < 4) {
      throw new Error("Invalid packet structure: Frame too small");
    }

    const view = new DataView(arrayBuffer);
    const metadataLength = view.getUint32(0, false);

    const metadataBytes = new Uint8Array(arrayBuffer, 4, metadataLength);
    const metadataStr = new TextDecoder().decode(metadataBytes);
    const metadata = JSON.parse(metadataStr);

    const encodedBytes = new Uint8Array(arrayBuffer, 4 + metadataLength);

    huffman = new HuffmanCoding();
    huffman.root = huffman.deserializeTree(metadata.tree);

    const binaryString = huffman.bytesToBinary(encodedBytes);
    const decodedText = huffman.decode(binaryString, metadata.originalLength);

    elements.decodedText.value = decodedText;
    UI.displayDecodeStats(metadata.originalLength, decodedText.length);

    if (currentOriginalText) {
      const isMatch = currentOriginalText === decodedText;
      UI.displayVerification(isMatch);
    } else {
      UI.displayVerification(true);
    }

    elements.decodeResults.classList.remove("hidden");
    elements.decodeResults.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    UI.showSuccess("Restoration Cycle Successful.");
  } catch (error) {
    UI.showError(`Restoration Cycle Fault: ${error.message}`);
    console.error(error);
  } finally {
    UI.hideLoading();
  }
}

function downloadDecodedFile() {
  const text = elements.decodedText.value;
  if (!text) return;

  const blob = new Blob([text], { type: "text/plain" });
  downloadBlob(blob, "decoded-text.txt");
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Global Activation
init();
