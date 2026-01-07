/**
 * UI Helper Functions
 * Iteration 5: Vibrant Gradient Color Scheme
 */

const UI = {
  // Show loading overlay
  showLoading() {
    const loading = document.getElementById("loading");
    if (loading) {
      loading.classList.remove("hidden");
      loading.classList.add("flex");
    }
  },

  // Hide loading overlay
  hideLoading() {
    const loading = document.getElementById("loading");
    if (loading) {
      loading.classList.add("hidden");
      loading.classList.remove("flex");
    }
  },

  // Show success/error
  showSuccess(msg) {
    console.log("✅", msg);
  },
  showError(msg) {
    alert("CRITICAL ERROR: " + msg);
  },

  // Display Frequency Analysis
  displayFrequencyTable(frequencies) {
    const container = document.getElementById("frequency-table");
    const badge = document.getElementById("frequency-count-badge");

    if (badge) badge.textContent = `${frequencies.length} Unique Characters`;

    const table = document.createElement("table");
    table.className = "min-w-full m-2 bg-white";
    table.innerHTML = `
        <thead>
            <tr>
                <th class="w-20">Key</th>
                <th class="text-right">Freq</th>
                <th class="pl-8">Weight Distribution</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    const totalChars = frequencies.reduce(
      (sum, item) => sum + item.frequency,
      0
    );

    frequencies.forEach((item) => {
      const percentage = ((item.frequency / totalChars) * 100).toFixed(1);
      const displayChar = this.getDisplayChar(item.char);

      const row = document.createElement("tr");
      row.innerHTML = `
          <td class="font-mono font-bold">
             <span class="code-inline">${displayChar}</span>
          </td>
          <td class="text-right font-mono text-neutral-700 tabular-nums">${item.frequency}</td>
          <td class="pl-8 pr-6">
              <div class="flex items-center gap-3">
                  <div class="flex-1 h-2 bg-primary-50 rounded-full overflow-hidden">
                      <div class="h-full bg-gradient-primary rounded-full transition-all duration-1000" style="width: 0%" data-width="${percentage}%"></div>
                  </div>
                  <span class="text-[10px] font-bold text-primary-600 w-8 tabular-nums">${percentage}%</span>
              </div>
          </td>
      `;
      tbody.appendChild(row);
    });

    container.innerHTML = "";
    container.appendChild(table);

    // Animate bars
    setTimeout(() => {
      container.querySelectorAll("[data-width]").forEach((el) => {
        el.style.width = el.getAttribute("data-width");
      });
    }, 100);
  },

  // Display Code Map
  displayCodesTable(codes) {
    const container = document.getElementById("codes-table");
    const table = document.createElement("table");
    table.className = "min-w-full m-2 bg-white";
    table.innerHTML = `
        <thead>
            <tr>
                <th class="w-24">Character</th>
                <th>Binary Prefix Code</th>
                <th class="text-right">Bits</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    codes.forEach((item) => {
      const row = document.createElement("tr");
      row.innerHTML = `
          <td class="font-bold">
            <span class="code-inline">${this.getDisplayChar(item.char)}</span>
          </td>
          <td class="font-mono text-primary-600 font-bold tracking-widest">${
            item.code
          }</td>
          <td class="text-right text-accent-600 font-mono text-xs tabular-nums font-bold">${
            item.length
          }b</td>
      `;
      tbody.appendChild(row);
    });

    container.innerHTML = "";
    container.appendChild(table);
  },

  /**
   * Compression Performance Hub Summary
   * Rendered in 3 distinct cards at the top
   */
  displayFrequencyStats(stats) {
    const hub = document.getElementById("compression-stats-sidebar");
    if (!hub) return;

    hub.innerHTML = `
        <!-- Original Card -->
        <div class="bg-white p-6 rounded-2xl border-2 border-primary-100 shadow-material flex flex-col justify-between hover:shadow-lg transition-all">
            <div class="flex items-center gap-2 mb-4">
                <div class="p-1.5 bg-gradient-to-br from-primary-100 to-accent-100 rounded text-primary-600">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest text-primary-600">Raw Data</span>
            </div>
            <div>
                <div class="text-3xl font-black text-neutral-900 tabular-nums">${stats.originalSize.toLocaleString()} <span class="text-xs text-neutral-400 font-bold">BYTES</span></div>
                <p class="text-[10px] text-neutral-400 font-bold mt-1">${(
                  stats.originalSize * 8
                ).toLocaleString()} bits total stream</p>
            </div>
        </div>

        <!-- Compressed Card -->
        <div class="bg-white p-6 rounded-2xl border-2 border-accent-100 shadow-material flex flex-col justify-between hover:shadow-lg transition-all">
            <div class="flex items-center gap-2 mb-4">
                <div class="p-1.5 bg-gradient-to-br from-accent-100 to-primary-100 rounded text-accent-600">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest text-accent-600">Compressed</span>
            </div>
            <div>
                <div class="text-3xl font-black text-accent-600 tabular-nums">${stats.encodedBytes.toLocaleString()} <span class="text-xs text-accent-400 font-bold">BYTES</span></div>
                <p class="text-[10px] text-emerald-500 font-bold mt-1">Saved: ${(
                  stats.originalSize - stats.encodedBytes
                ).toLocaleString()} bytes</p>
            </div>
        </div>

        <!-- Efficiency Card -->
        <div class="bg-gradient-primary p-6 rounded-2xl shadow-glow flex items-center justify-between text-white hover:shadow-xl transition-all">
            <div>
                <span class="text-[10px] font-black uppercase tracking-widest text-primary-200 opacity-80 mb-2 block">Transmission Efficiency</span>
                <div class="text-4xl font-black tracking-tighter">${
                  stats.compressionRatio
                }%</div>
            </div>
            <div class="w-14 h-14 rounded-full border-4 border-white/20 flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 opacity-40" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5V2a1 1 0 112 0v5a1 1 0 01-1 1h-6z" clip-rule="evenodd" />
                    <path fill-rule="evenodd" d="M3 18a1 1 0 01-1-1v-1a1 1 0 011-1h5a1 1 0 011 1v1a1 1 0 01-1 1H3zm0-5a1 1 0 01-1-1v-1a1 1 0 011-1h5a1 1 0 011 1v1a1 1 0 01-1 1H3zm0-5a1 1 0 01-1-1V6a1 1 0 011-1h5a1 1 0 011 1v1a1 1 0 01-1 1H3z" clip-rule="evenodd" />
                </svg>
            </div>
        </div>
    `;

    // Unhide Results
    document.getElementById("encode-results")?.classList.remove("hidden");
  },

  displayTreeInfo(stats) {
    const container = document.getElementById("tree-info-compact");
    if (container) {
      container.innerHTML = `
          <div class="flex items-center gap-2">
              <span class="text-primary-600">Path Depth:</span>
              <span class="text-neutral-900 font-bold">${stats.treeHeight}</span>
          </div>
          <div class="w-px h-3 bg-primary-200"></div>
          <div class="flex items-center gap-2">
              <span class="text-highlight-600">Unique Nodes:</span>
              <span class="text-neutral-900 font-bold">${stats.uniqueChars}</span>
          </div>
      `;
    }
  },

  displayTreeVisualization(treeString) {
    const container = document.getElementById("tree-visualization");
    if (container) container.textContent = treeString;
  },

  displayCodesStats(stats) {
    // Handled in other specific hub cards
  },

  displayCompressionStats(stats) {
    const container = document.getElementById("payload-stats");
    const bitBadge = document.getElementById("bit-length-badge");

    if (container) {
      container.innerHTML = `
          <span class="text-neutral-700">${stats.encodedBytes.toLocaleString()} Bytes</span>
          <span class="opacity-20 text-neutral-300">|</span>
          <span class="text-accent-600 font-bold">${(
            stats.encodedBytes * 8
          ).toLocaleString()} Bits</span>
          <span class="opacity-20 text-neutral-300">|</span>
          <span class="text-primary-600 font-bold">Optimization: ${
            stats.compressionRatio
          }%</span>
      `;
    }

    if (bitBadge) {
      bitBadge.textContent = `${(
        stats.encodedBytes * 8
      ).toLocaleString()} bits transmission length`;
    }

    document
      .getElementById("binary-preview-container")
      ?.classList.remove("hidden");
  },

  displayBinaryPreview(binaryString) {
    const container = document.getElementById("binary-preview");
    if (!container) return;

    // Formatting bitstream with distinct light-mode contrast
    let formatted = "";
    for (let i = 0; i < binaryString.length; i += 8) {
      formatted += binaryString.substring(i, i + 8) + " ";
      if ((i + 16) % 64 === 0) formatted += "\n";
    }

    container.textContent = formatted;
  },

  displayDecodeStats(originalLength, decodedLength) {
    const container = document.getElementById("decode-stats-compact");
    if (container) {
      container.innerHTML = `
          <div class="px-3 py-1 bg-gradient-to-r from-primary-50 to-highlight-50 rounded-md border-2 border-primary-200">
              <span class="text-[9px] font-black text-primary-600 uppercase mr-2 tracking-widest">Restored</span>
              <span class="text-sm font-bold text-neutral-900">${decodedLength.toLocaleString()} Characters</span>
          </div>
          <div class="px-3 py-1 bg-gradient-to-r from-highlight-50 to-primary-50 rounded-md border-2 border-highlight-200">
              <span class="text-[9px] font-black text-highlight-600 uppercase mr-2 tracking-widest">Source Bits</span>
              <span class="text-sm font-bold text-neutral-900">${originalLength.toLocaleString()}</span>
          </div>
      `;
    }
  },

  displayVerification(isMatch) {
    const card = document.getElementById("verification-card");
    if (!card) return;

    if (isMatch) {
      card.innerHTML = `
          <div class="v-success p-8 rounded-2xl animate-fade-in flex items-center gap-6 shadow-lg">
              <div class="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
              </div>
              <div>
                  <h3 class="text-xl font-bold text-emerald-900">Verification</h3>
                  <p class="text-emerald-700/80 text-sm mt-0.5 font-medium italic">Decoding Successful!</p>
              </div>
          </div>
      `;
    } else {
      card.innerHTML = `
          <div class="v-error p-8 rounded-2xl animate-fade-in flex items-center gap-6 shadow-lg">
              <div class="w-14 h-14 bg-rose-500 text-white rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-rose-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
                  </svg>
              </div>
              <div>
                  <h3 class="text-xl font-bold text-rose-900">Checksum Information Mismatch</h3>
                  <p class="text-rose-700/80 text-sm mt-0.5 font-medium italic">Warning: Reconstruction parity error detected. The recovered stream is inconsistent.</p>
              </div>
          </div>
      `;
    }
  },

  getDisplayChar(char) {
    if (char === "\n") return "↵ NEWLINE";
    if (char === "\t") return "⇥ TAB";
    if (char === " ") return "␣ SPACE";
    return char;
  },
};

window.UI = UI;
