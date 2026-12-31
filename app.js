/* Quantum Circuit Studio — Interactive Controller, Visualizers & Drag-and-Drop */

const SDK_META = {
  qiskit: { label: "Python · Qiskit 1.x / 2.x",    ext: "py",   lang: "python" },
  cirq:   { label: "Python · Google Cirq",        ext: "py",   lang: "python" },
  qsharp: { label: "Q# · Microsoft QDK 1.0+",     ext: "qs",   lang: "qsharp" },
  braket: { label: "Python · Amazon Braket",      ext: "py",   lang: "python" },
  guppy:  { label: "Python · Quantinuum Guppy",   ext: "py",   lang: "python" },
  qasm2:  { label: "OpenQASM 2.0 (qelib1)",       ext: "qasm", lang: "qasm" },
  qasm3:  { label: "OpenQASM 3.0 (stdgates)",     ext: "qasm", lang: "qasm" }
};

const appState = {
  title: "Bell State |Φ⁺⟩",
  activePresetId: "bell_phi_plus",
  activeDocTab: "preset",
  activeGuideId: "interference",
  docGateFocus: null,
  docPresetFocus: null,
  qubits: 2,
  columns: 8,
  operations: [],
  selectedGate: "H",
  selectedOpId: null,
  activeCategory: "all",
  searchQuery: "",
  pending: [],        // [{ column, qubit }]
  pendingColumn: null,
  paletteParams: {},  // { gateKey: { theta, phi, lambda } }
  matrixNumeric: false,
  activeOutTab: "code",
  activeSdk: "qiskit",
  shots: 1024,
  lsbOrder: false,
  hideZeroAmps: true,
  simResult: { vector: [], measuredQubits: [], hasReset: false },
  sampledCounts: null,
  history: [],
  historyIndex: -1,
  dragPayload: null
};

let opCounter = 1;
function makeId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `op_${Date.now()}_${opCounter++}`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 1800);
}

function setStatus(msg) {
  document.getElementById("circuitStatus").textContent = msg;
}

function trackEvent(name, params = {}) {
  if (typeof gtag === "function") {
    try { gtag("event", name, params); } catch {}
  }
}

/* ==================== UNDO / REDO HISTORY ==================== */
function cloneSnapshot() {
  return JSON.stringify({
    title: appState.title,
    qubits: appState.qubits,
    columns: appState.columns,
    operations: appState.operations
  });
}

function pushHistory() {
  const snap = cloneSnapshot();
  if (appState.history[appState.historyIndex] === snap) return;
  appState.history = appState.history.slice(0, appState.historyIndex + 1);
  appState.history.push(snap);
  if (appState.history.length > 60) appState.history.shift();
  appState.historyIndex = appState.history.length - 1;
  updateHistoryButtons();
}

function restoreSnapshot(snap) {
  const data = JSON.parse(snap);
  appState.title = data.title;
  appState.qubits = data.qubits;
  appState.columns = data.columns;
  appState.operations = data.operations;
  appState.selectedOpId = null;
  appState.pending = [];
  appState.pendingColumn = null;
  document.getElementById("circuitTitleInput").value = appState.title;
  refreshAll(false);
  updateHistoryButtons();
}

function updateHistoryButtons() {
  document.getElementById("undoBtn").disabled = appState.historyIndex <= 0;
  document.getElementById("redoBtn").disabled = appState.historyIndex >= appState.history.length - 1;
}

function undo() {
  if (appState.historyIndex <= 0) return;
  appState.historyIndex--;
  restoreSnapshot(appState.history[appState.historyIndex]);
  setStatus("Undid last change");
}

function redo() {
  if (appState.historyIndex >= appState.history.length - 1) return;
  appState.historyIndex++;
  restoreSnapshot(appState.history[appState.historyIndex]);
  setStatus("Redid change");
}

/* ==================== GATE PARAMS HELPERS ==================== */
function getPaletteParams(gate) {
  if (!appState.paletteParams[gate]) {
    appState.paletteParams[gate] = getDefaultParams(gate);
  }
  return appState.paletteParams[gate];
}

function getSelectedOp() {
  return appState.operations.find(op => op.id === appState.selectedOpId) || null;
}

function formatOpAngleSummary(op) {
  const def = GATE_DEFS[op.gate];
  if (!def || !def.params) return "";
  if (def.params.length === 1) {
    return formatAngle(getParamVal(op, def.params[0].key, def.params[0].default), "label");
  }
  return def.params.map(p => formatAngle(getParamVal(op, p.key, p.default), "label")).join(",");
}

/* ==================== CATEGORY TABS & GATE LIBRARY ==================== */
function renderCategoryTabs() {
  const wrap = document.getElementById("categoryTabs");
  wrap.innerHTML = "";
  GATE_CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `cat-pill ${cat.id === appState.activeCategory ? "active" : ""}`;
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      appState.activeCategory = cat.id;
      renderCategoryTabs();
      renderGateLibrary();
    });
    wrap.appendChild(btn);
  });
}

function renderGateLibrary() {
  const wrap = document.getElementById("gateLibrary");
  const q = appState.searchQuery.trim().toLowerCase();
  const filtered = GATE_ORDER.filter(key => {
    const def = GATE_DEFS[key];
    if (appState.activeCategory !== "all" && def.category !== appState.activeCategory) return false;
    if (!q) return true;
    return (
      key.toLowerCase().includes(q) ||
      def.label.toLowerCase().includes(q) ||
      def.name.toLowerCase().includes(q) ||
      def.desc.toLowerCase().includes(q)
    );
  });

  document.getElementById("gateCountBadge").textContent = filtered.length;
  wrap.innerHTML = "";

  filtered.forEach(key => {
    const def = GATE_DEFS[key];
    const btn = document.createElement("button");
    btn.className = `gate-tile color-${def.color} ${!appState.selectedOpId && appState.selectedGate === key ? "selected" : ""}`;
    btn.draggable = true;
    btn.title = `${def.name} (${def.qubits}q) — ${def.desc}`;
    btn.innerHTML = `<span class="sym">${def.label}</span><span class="sub">${def.qubits > 1 ? `${def.qubits}q` : def.params ? "param" : def.category === "ops" ? "op" : key === def.label ? "" : key.toLowerCase()}</span>`;

    btn.addEventListener("click", () => {
      appState.selectedOpId = null;
      appState.selectedGate = key;
      appState.pending = [];
      appState.pendingColumn = null;
      renderGateLibrary();
      renderInspector();
      renderCircuit();
      updateHint();
    });

    btn.addEventListener("dragstart", e => {
      appState.dragPayload = { type: "palette", gate: key };
      e.dataTransfer.setData("text/plain", JSON.stringify(appState.dragPayload));
      e.dataTransfer.effectAllowed = "copy";
      appState.selectedOpId = null;
      appState.selectedGate = key;
      renderGateLibrary();
      renderInspector();
    });

    wrap.appendChild(btn);
  });
}

/* ==================== GATE INSPECTOR ==================== */
function renderInspector() {
  const placed = getSelectedOp();
  const gateKey = placed ? placed.gate : appState.selectedGate;
  const def = GATE_DEFS[gateKey];
  const params = placed ? (placed.params || {}) : getPaletteParams(gateKey);

  const badge = document.getElementById("inspectorBadge");
  badge.textContent = def.label;
  badge.className = `inspector-badge color-${def.color}`;

  document.getElementById("inspectorName").textContent = def.name;
  const catLabel = GATE_CATEGORIES.find(c => c.id === def.category)?.label || def.category;
  document.getElementById("inspectorSub").textContent = placed
    ? `Placed @ q[${placed.qubits.join(",")}] · step ${placed.column + 1}`
    : `${def.qubits}-qubit · ${catLabel}`;

  document.getElementById("inspectorDesc").textContent = def.desc;
  document.getElementById("deleteSelectedOpBtn").classList.toggle("hidden", !placed);

  // Parameter sliders + quick π presets
  const pWrap = document.getElementById("inspectorParams");
  pWrap.innerHTML = "";
  if (def.params) {
    def.params.forEach(p => {
      const val = getParamVal(params, p.key, p.default);
      const row = document.createElement("div");
      row.className = "param-row";
      row.innerHTML = `
        <div class="param-label-row">
          <span>Parameter ${p.label}${placed ? " (this gate)" : " (default)"}</span>
          <strong class="param-pretty">${formatAngle(val, "label")}</strong>
        </div>
        <div class="param-slider-row">
          <input type="range" min="-6.283185307" max="6.283185307" step="0.01" value="${val}">
          <input class="param-num" type="number" step="0.01" value="${val.toFixed(3)}">
        </div>
        <div class="angle-presets"></div>
      `;

      const slider = row.querySelector('input[type="range"]');
      const numInput = row.querySelector(".param-num");
      const pretty = row.querySelector(".param-pretty");
      const presetWrap = row.querySelector(".angle-presets");

      const applyVal = (nextVal, commit) => {
        if (Number.isNaN(nextVal)) return;
        if (placed) {
          placed.params = { ...(placed.params || {}), [p.key]: nextVal };
        } else {
          getPaletteParams(gateKey)[p.key] = nextVal;
        }
        slider.value = Math.max(-2 * Math.PI, Math.min(2 * Math.PI, nextVal));
        numInput.value = nextVal.toFixed(3);
        pretty.textContent = formatAngle(nextVal, "label");
        presetWrap.querySelectorAll(".angle-chip").forEach(ch => {
          ch.classList.toggle("active", Math.abs(Number(ch.dataset.val) - nextVal) < 1e-3);
        });
        renderMatrix(gateKey, placed ? placed.params : getPaletteParams(gateKey));
        if (placed) {
          renderCircuit();
          updateCode();
          runSimulation(false);
          if (commit) pushHistory();
        }
      };

      slider.addEventListener("input", e => applyVal(Number(e.target.value), false));
      slider.addEventListener("change", () => { if (placed) pushHistory(); });
      numInput.addEventListener("change", e => applyVal(Number(e.target.value), true));

      ANGLE_PRESETS.forEach(pr => {
        const chip = document.createElement("button");
        chip.className = `angle-chip ${Math.abs(pr.value - val) < 1e-3 ? "active" : ""}`;
        chip.dataset.val = pr.value;
        chip.textContent = pr.label;
        chip.addEventListener("click", () => applyVal(pr.value, true));
        presetWrap.appendChild(chip);
      });

      pWrap.appendChild(row);
    });
  }

  // Placed multi-qubit controls (Reverse/Swap control & target)
  const qWrap = document.getElementById("inspectorQubitControls");
  if (placed && placed.qubits.length === 2) {
    qWrap.classList.remove("hidden");
    qWrap.innerHTML = `<span>Wires: <strong>q${placed.qubits[0]} → q${placed.qubits[1]}</strong></span>`;
    const flipBtn = document.createElement("button");
    flipBtn.className = "btn tiny ghost";
    flipBtn.textContent = "⇅ Flip qubits";
    flipBtn.addEventListener("click", () => {
      placed.qubits = [placed.qubits[1], placed.qubits[0]];
      pushHistory();
      refreshAll(false);
      setStatus("Swapped gate qubits");
    });
    qWrap.appendChild(flipBtn);
  } else {
    qWrap.classList.add("hidden");
    qWrap.innerHTML = "";
  }

  renderMatrix(gateKey, params);
}

function renderMatrix(gateKey, params) {
  const def = GATE_DEFS[gateKey];
  const matWrap = document.getElementById("matrixView");
  const toggleBtn = document.getElementById("matrixModeToggle");
  const numMat = getNumericDisplayMatrix(gateKey, params);
  toggleBtn.classList.toggle("hidden", !numMat);
  toggleBtn.textContent = appState.matrixNumeric ? "Symbolic" : "Numeric";

  const mat = appState.matrixNumeric && numMat ? numMat : def.matrix;
  const cols = mat[0].length;
  matWrap.className = `matrix-view cols-${cols}`;
  matWrap.innerHTML = mat.flat().map(cell => `<div class="matrix-cell">${cell}</div>`).join("");
}

/* ==================== CIRCUIT GRID & DRAG/DROP ==================== */
function opAt(column, qubit) {
  return appState.operations.find(op => op.column === column && op.qubits.includes(qubit));
}

function updateHint() {
  const hint = document.getElementById("placementHint");
  const text = document.getElementById("placementHintText");
  const cancelBtn = document.getElementById("cancelPendingBtn");
  const def = GATE_DEFS[appState.selectedGate];

  if (appState.pending.length > 0) {
    const rem = def.qubits - appState.pending.length;
    const roleIdx = appState.pending.length;
    const roleWord = def.role[roleIdx] === "control" ? "control" : def.role[roleIdx]?.startsWith("target") ? "target" : `qubit ${roleIdx + 1}`;
    hint.classList.add("active");
    cancelBtn.classList.remove("hidden");
    text.textContent = `${def.label} (step ${appState.pendingColumn + 1}): click ${roleWord} wire (${rem} more qubit${rem > 1 ? "s" : ""}).`;
  } else {
    hint.classList.remove("active");
    cancelBtn.classList.add("hidden");
    if (def.qubits === 1) {
      text.textContent = `${def.name} selected — drag onto any wire or click a cell to place. Click placed gates to edit.`;
    } else {
      const firstRole = def.role[0] === "control" ? "control qubit" : "first qubit";
      text.textContent = `${def.name} (${def.qubits}q) — click the ${firstRole} wire (or drag onto a column).`;
    }
  }
}

function renderCircuit() {
  const grid = document.getElementById("circuitGrid");
  grid.style.setProperty("--columns", appState.columns);
  grid.style.setProperty("--qubits", appState.qubits);
  grid.innerHTML = "";

  const bloch = appState.simResult.vector.length
    ? getBlochVectors(appState.simResult.vector, appState.qubits)
    : [];

  // Corner header
  const corner = document.createElement("div");
  corner.className = "grid-col-header";
  corner.textContent = "qubit";
  grid.appendChild(corner);

  for (let c = 0; c < appState.columns; c++) {
    const ch = document.createElement("div");
    ch.className = "grid-col-header";
    ch.textContent = String(c + 1).padStart(2, "0");
    grid.appendChild(ch);
  }

  for (let q = 0; q < appState.qubits; q++) {
    const p1 = bloch[q] ? Math.round(bloch[q].p1 * 100) : 0;
    const qh = document.createElement("div");
    qh.className = "qubit-header";
    qh.innerHTML = `
      <div class="q-name-wrap">
        <span class="q-name">q[${q}]</span>
        <span class="q-ket">|0⟩</span>
      </div>
      <div class="q-prob-mini" title="Marginal probability P(|1⟩) = ${p1}%">
        <div class="q-prob-bar"><div class="q-prob-fill" style="width:${p1}%"></div></div>
        <span class="q-prob-txt">${p1}%</span>
      </div>
    `;
    grid.appendChild(qh);

    for (let c = 0; c < appState.columns; c++) {
      const cell = document.createElement("div");
      cell.className = "circuit-cell";
      cell.dataset.column = c;
      cell.dataset.qubit = q;

      if (appState.pending.length > 0 && c === appState.pendingColumn) {
        cell.classList.add("pending-pick");
        if (appState.pending.includes(q)) cell.classList.add("pending-chosen");
      }

      const op = opAt(c, q);
      if (op) {
        cell.classList.add("has-op");
        cell.appendChild(buildOpNode(op, q));
      }

      cell.addEventListener("click", () => handleCellClick(c, q));
      cell.addEventListener("dragover", e => {
        e.preventDefault();
        cell.classList.add("drag-over");
      });
      cell.addEventListener("dragleave", () => cell.classList.remove("drag-over"));
      cell.addEventListener("drop", e => {
        e.preventDefault();
        cell.classList.remove("drag-over");
        handleCellDrop(e, c, q);
      });

      grid.appendChild(cell);
    }
  }

  requestAnimationFrame(renderConnectorsAndBarriers);
  updateMetrics();
}

function buildOpNode(op, q) {
  const def = GATE_DEFS[op.gate];
  const roleIdx = op.qubits.indexOf(q);
  const role = def.role[roleIdx] || "gate";

  const node = document.createElement("div");
  node.className = `op-node color-${def.color} ${op.id === appState.selectedOpId ? "selected-op" : ""}`;
  node.draggable = true;
  node.title = `${def.name}${def.params ? ` (${formatOpAngleSummary(op)})` : ""} — click to edit, right-click to remove`;

  if (role === "control") {
    node.classList.add("op-control");
  } else if (role === "control-z") {
    node.classList.add("op-control-z");
  } else if (role === "target-x") {
    node.classList.add("op-target-x");
  } else if (role === "swap") {
    node.classList.add("op-swap");
  } else if (role === "measure") {
    node.classList.add("op-measure");
    node.innerHTML = `<svg viewBox="0 0 28 24" width="22" height="19" fill="none" stroke="currentColor" stroke-width="1.8">
      <path d="M4 18 A10 10 0 0 1 24 18" stroke-linecap="round"/>
      <line x1="14" y1="18" x2="21" y2="7" stroke-linecap="round"/>
      <circle cx="14" cy="18" r="1.6" fill="currentColor"/>
    </svg>`;
  } else if (role === "reset") {
    node.classList.add("op-reset");
    node.textContent = "|0⟩";
  } else if (role === "barrier") {
    node.classList.add("op-box");
    node.innerHTML = `<span>BAR</span>`;
  } else if (role === "target-box") {
    node.classList.add("op-box");
    const sub = def.params ? `<span class="op-sub">${formatOpAngleSummary(op)}</span>` : "";
    node.innerHTML = `<span>${def.targetLabel || def.label}</span>${sub}`;
  } else if (role === "pair" || role === "pair-dir") {
    node.classList.add("op-box");
    const tag = role === "pair-dir" ? (roleIdx === 0 ? "a" : "b") : "";
    const sub = def.params ? formatOpAngleSummary(op) : tag;
    node.innerHTML = `<span>${def.pairLabel || def.label}</span>${sub ? `<span class="op-sub">${sub}</span>` : ""}`;
  } else {
    node.classList.add("op-box");
    const sub = def.params ? `<span class="op-sub">${formatOpAngleSummary(op)}</span>` : "";
    node.innerHTML = `<span>${def.label}</span>${sub}`;
  }

  // Hover delete badge
  const del = document.createElement("button");
  del.className = "op-remove-badge";
  del.textContent = "×";
  del.title = "Remove gate";
  del.addEventListener("click", e => {
    e.stopPropagation();
    removeOp(op.id);
  });
  node.appendChild(del);

  node.addEventListener("click", e => {
    e.stopPropagation();
    appState.selectedOpId = op.id;
    appState.pending = [];
    appState.pendingColumn = null;
    renderGateLibrary();
    renderInspector();
    renderCircuit();
    updateHint();
  });

  node.addEventListener("contextmenu", e => {
    e.preventDefault();
    e.stopPropagation();
    removeOp(op.id);
  });

  node.addEventListener("dragstart", e => {
    appState.dragPayload = { type: "move", opId: op.id, anchorQubit: q };
    e.dataTransfer.setData("text/plain", JSON.stringify(appState.dragPayload));
    e.dataTransfer.effectAllowed = "move";
  });

  return node;
}

function renderConnectorsAndBarriers() {
  const grid = document.getElementById("circuitGrid");
  grid.querySelectorAll(".op-connector, .barrier-line").forEach(el => el.remove());
  const gridRect = grid.getBoundingClientRect();

  appState.operations.forEach(op => {
    if (op.gate === "BARRIER") {
      const topCell = grid.querySelector(`[data-column="${op.column}"][data-qubit="0"]`);
      const botCell = grid.querySelector(`[data-column="${op.column}"][data-qubit="${appState.qubits - 1}"]`);
      if (!topCell || !botCell) return;
      const tr = topCell.getBoundingClientRect();
      const br = botCell.getBoundingClientRect();
      const line = document.createElement("div");
      line.className = "barrier-line";
      line.style.left = `${tr.left - gridRect.left + tr.width / 2}px`;
      line.style.top = `${tr.top - gridRect.top}px`;
      line.style.height = `${br.bottom - tr.top}px`;
      grid.appendChild(line);
      return;
    }

    if (op.qubits.length < 2) return;
    const minQ = Math.min(...op.qubits);
    const maxQ = Math.max(...op.qubits);
    const firstCell = grid.querySelector(`[data-column="${op.column}"][data-qubit="${minQ}"]`);
    const lastCell = grid.querySelector(`[data-column="${op.column}"][data-qubit="${maxQ}"]`);
    if (!firstCell || !lastCell) return;
    const fr = firstCell.getBoundingClientRect();
    const lr = lastCell.getBoundingClientRect();
    const def = GATE_DEFS[op.gate];
    const line = document.createElement("div");
    line.className = `op-connector color-${def.color}`;
    line.style.left = `${fr.left - gridRect.left + fr.width / 2}px`;
    line.style.top = `${fr.top - gridRect.top + fr.height / 2}px`;
    line.style.height = `${lr.top - fr.top}px`;
    grid.appendChild(line);
  });
}

function canPlaceQubits(column, qubits, ignoreOpId = null) {
  if (qubits.some(q => q < 0 || q >= appState.qubits)) return false;
  if (new Set(qubits).size !== qubits.length) return false;
  return !appState.operations.some(op =>
    op.id !== ignoreOpId && op.column === column && op.qubits.some(q => qubits.includes(q))
  );
}

function handleCellClick(column, qubit) {
  const def = GATE_DEFS[appState.selectedGate];
  if (def.qubits === 1) {
    if (opAt(column, qubit)) {
      const existing = opAt(column, qubit);
      appState.selectedOpId = existing.id;
      renderInspector();
      renderCircuit();
      return;
    }
    const newOp = {
      id: makeId(),
      gate: appState.selectedGate,
      column,
      qubits: [qubit],
      params: def.params ? { ...getPaletteParams(appState.selectedGate) } : {}
    };
    appState.operations.push(newOp);
    appState.selectedOpId = newOp.id;
    pushHistory();
    refreshAll(false);
    setStatus(`Placed ${def.name} on q[${qubit}]`);
  } else {
    if (opAt(column, qubit)) {
      setStatus("Cell already occupied — pick an empty wire");
      return;
    }
    if (appState.pending.length === 0) {
      appState.pending = [qubit];
      appState.pendingColumn = column;
    } else {
      if (column !== appState.pendingColumn) {
        setStatus("Multi-qubit gates must stay in the same step column");
        return;
      }
      if (appState.pending.includes(qubit)) {
        appState.pending = appState.pending.filter(x => x !== qubit);
        if (appState.pending.length === 0) appState.pendingColumn = null;
      } else {
        appState.pending.push(qubit);
      }
    }

    if (appState.pending.length === def.qubits) {
      const newOp = {
        id: makeId(),
        gate: appState.selectedGate,
        column: appState.pendingColumn,
        qubits: [...appState.pending],
        params: def.params ? { ...getPaletteParams(appState.selectedGate) } : {}
      };
      appState.operations.push(newOp);
      appState.selectedOpId = newOp.id;
      appState.pending = [];
      appState.pendingColumn = null;
      pushHistory();
      refreshAll(false);
      setStatus(`Placed ${def.name} on q[${newOp.qubits.join(", ")}]`);
    } else {
      renderCircuit();
      updateHint();
    }
  }
}

function handleCellDrop(e, column, qubit) {
  let payload = appState.dragPayload;
  if (!payload) {
    try { payload = JSON.parse(e.dataTransfer.getData("text/plain")); } catch {}
  }
  appState.dragPayload = null;
  if (!payload) return;

  if (payload.type === "palette") {
    const def = GATE_DEFS[payload.gate];
    if (!def) return;
    if (def.qubits === 1) {
      if (!canPlaceQubits(column, [qubit])) {
        setStatus("Cell occupied");
        return;
      }
      const newOp = {
        id: makeId(),
        gate: payload.gate,
        column,
        qubits: [qubit],
        params: def.params ? { ...getPaletteParams(payload.gate) } : {}
      };
      appState.operations.push(newOp);
      appState.selectedOpId = newOp.id;
      pushHistory();
      refreshAll(false);
      setStatus(`Dropped ${def.name} on q[${qubit}]`);
    } else {
      // Auto-select adjacent qubits if available, otherwise start interactive picking
      if (qubit + def.qubits <= appState.qubits) {
        const autoQubits = Array.from({ length: def.qubits }, (_, i) => qubit + i);
        if (canPlaceQubits(column, autoQubits)) {
          const newOp = {
            id: makeId(),
            gate: payload.gate,
            column,
            qubits: autoQubits,
            params: def.params ? { ...getPaletteParams(payload.gate) } : {}
          };
          appState.operations.push(newOp);
          appState.selectedOpId = newOp.id;
          pushHistory();
          refreshAll(false);
          setStatus(`Placed ${def.name} on q[${autoQubits.join(", ")}]`);
          return;
        }
      }
      appState.selectedGate = payload.gate;
      appState.pending = [];
      appState.pendingColumn = null;
      handleCellClick(column, qubit);
    }
  } else if (payload.type === "move") {
    const op = appState.operations.find(o => o.id === payload.opId);
    if (!op) return;
    const delta = qubit - payload.anchorQubit;
    const nextQubits = op.qubits.map(q => q + delta);
    if (!canPlaceQubits(column, nextQubits, op.id)) {
      setStatus("Cannot move gate there (out of bounds or occupied)");
      return;
    }
    op.column = column;
    op.qubits = nextQubits;
    appState.selectedOpId = op.id;
    pushHistory();
    refreshAll(false);
    setStatus(`Moved ${GATE_DEFS[op.gate].name} to step ${column + 1}`);
  }
}

function removeOp(id) {
  appState.operations = appState.operations.filter(op => op.id !== id);
  if (appState.selectedOpId === id) appState.selectedOpId = null;
  pushHistory();
  refreshAll(false);
  setStatus("Removed gate");
}

/* ==================== CODEGEN ==================== */
function updateCode() {
  const sdk = appState.activeSdk;
  const meta = SDK_META[sdk];
  let code = "";
  if (sdk === "qiskit") code = generateQiskit(appState.qubits, appState.operations, appState.shots);
  else if (sdk === "cirq") code = generateCirq(appState.qubits, appState.operations, appState.shots);
  else if (sdk === "qsharp") code = generateQSharp(appState.qubits, appState.operations);
  else if (sdk === "braket") code = generateBraket(appState.qubits, appState.operations, appState.shots);
  else if (sdk === "guppy") code = generateGuppy(appState.qubits, appState.operations, appState.shots);
  else if (sdk === "qasm2") code = generateQASM2(appState.qubits, appState.operations);
  else if (sdk === "qasm3") code = generateQASM3(appState.qubits, appState.operations);

  document.getElementById("codeLangLabel").textContent = meta.label;
  const codeEl = document.querySelector("#codeBlock code");
  codeEl.innerHTML = highlightCode(code, meta.lang);
  codeEl.dataset.raw = code;

  const lineCount = code.split("\n").length;
  document.getElementById("codeLineNumbers").textContent =
    Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
}

/* ==================== SIMULATION, BLOCH SPHERES & HISTOGRAM ==================== */
function runSimulation(forceResample = true) {
  appState.simResult = simulateCircuit(appState.qubits, appState.operations);
  if (forceResample || !appState.sampledCounts) {
    appState.sampledCounts = sampleHistogram(
      appState.simResult.vector,
      appState.qubits,
      appState.shots,
      appState.lsbOrder
    );
  }
  renderStateAndBloch();
  renderHistogram();
  updateMetrics();
}

function updateMetrics() {
  const m = computeCircuitMetrics(appState.qubits, appState.operations);
  document.getElementById("metricQubits").textContent = m.qubits;
  document.getElementById("metricDepth").textContent = m.depth;
  document.getElementById("metricGates").textContent = m.gates;
  document.getElementById("metricTwoPlus").textContent = m.twoPlus;
  document.getElementById("metricTCount").textContent = m.tCount;

  const bloch = appState.simResult.vector.length
    ? getBlochVectors(appState.simResult.vector, appState.qubits)
    : [];
  const minPurity = bloch.length ? Math.min(...bloch.map(b => b.purity)) : 1;
  const entEl = document.getElementById("metricEntangle");
  if (m.qubits < 2 || minPurity > 0.995) {
    entEl.textContent = "Separable";
    entEl.style.color = "";
  } else if (minPurity < 0.55) {
    entEl.textContent = "Max Entangled";
    entEl.style.color = "var(--accent-2)";
  } else {
    entEl.textContent = "Entangled";
    entEl.style.color = "var(--accent)";
  }
}

function buildBlochSVG(b) {
  // Simple isometric 3D projection: x points down-left, y points right, z points up
  const proj = (x, y, z) => {
    const px = 50 + (y * 0.92 - x * 0.42) * 32;
    const py = 50 + (x * 0.24 - z * 0.95) * 32;
    return [px, py];
  };
  const [vx, vy] = proj(b.bx, b.by, b.bz);
  const [xp, yp] = proj(1.08, 0, 0);
  const [ypX, ypY] = proj(0, 1.08, 0);
  const [zpX, zpY] = proj(0, 0, 1.08);
  const mixed = b.radius < 0.95;

  return `
    <svg viewBox="0 0 100 100" width="94" height="94" aria-label="Bloch sphere q${b.qubit}">
      <circle cx="50" cy="50" r="32" fill="none" stroke="var(--line-2)" stroke-width="1.2"/>
      <ellipse cx="50" cy="50" rx="32" ry="9.5" fill="none" stroke="var(--line-2)" stroke-width="0.9" stroke-dasharray="2.5 2"/>
      <line x1="50" y1="18" x2="50" y2="82" stroke="var(--line-2)" stroke-width="0.8"/>
      <line x1="50" y1="50" x2="${xp}" y2="${yp}" stroke="var(--line-2)" stroke-width="0.8"/>
      <line x1="50" y1="50" x2="${ypX}" y2="${ypY}" stroke="var(--line-2)" stroke-width="0.8"/>
      <text x="${zpX}" y="${zpY - 2}" font-size="7" fill="var(--muted)" text-anchor="middle">|0⟩</text>
      <text x="50" y="92" font-size="7" fill="var(--muted)" text-anchor="middle">|1⟩</text>
      <text x="${xp - 3}" y="${yp + 6}" font-size="7" fill="var(--muted)" text-anchor="middle">x</text>
      <text x="${ypX + 5}" y="${ypY + 2}" font-size="7" fill="var(--muted)" text-anchor="middle">y</text>
      <line x1="50" y1="50" x2="${vx.toFixed(1)}" y2="${vy.toFixed(1)}" stroke="${mixed ? "#f5a623" : "var(--accent-2)"}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="3.4" fill="${mixed ? "#f5a623" : "var(--accent-2)"}"/>
    </svg>
  `;
}

function buildPhaseWheel(amp) {
  const ang = cArg(amp);
  const px = 9 + 6.5 * Math.cos(ang);
  const py = 9 - 6.5 * Math.sin(ang);
  return `<svg viewBox="0 0 18 18" width="18" height="18" title="Phase: ${(ang * 180 / Math.PI).toFixed(1)}°">
    <circle cx="9" cy="9" r="7" fill="var(--panel-3)" stroke="var(--line-2)" stroke-width="1"/>
    <line x1="9" y1="9" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--accent-2)" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
}

function renderStateAndBloch() {
  const vec = appState.simResult.vector;
  const n = appState.qubits;
  const nonzero = vec.filter(v => cAbs(v) > 1e-6).length;
  const norm = Math.sqrt(vec.reduce((s, v) => s + cAbs2(v), 0));

  document.getElementById("stateQubits").textContent = n;
  document.getElementById("stateDim").textContent = vec.length;
  document.getElementById("stateNonzero").textContent = nonzero;
  document.getElementById("stateNorm").textContent = norm.toFixed(3);

  const bloch = getBlochVectors(vec, n);
  document.getElementById("blochGrid").innerHTML = bloch.map(b => `
    <div class="bloch-card">
      <div class="bloch-card-head">
        <strong>q[${b.qubit}]</strong>
        <span>|r|=${b.radius.toFixed(2)} · P=${b.purity.toFixed(2)}</span>
      </div>
      ${buildBlochSVG(b)}
      <div class="bloch-coords">(${b.bx.toFixed(2)}, ${b.by.toFixed(2)}, ${b.bz.toFixed(2)})</div>
    </div>
  `).join("");

  const rows = [];
  for (let i = 0; i < vec.length; i++) {
    const v = vec[i];
    const p = cAbs2(v);
    if (appState.hideZeroAmps && p < 1e-7) continue;
    let bits = i.toString(2).padStart(n, "0");
    if (appState.lsbOrder) bits = bits.split("").reverse().join("");
    rows.push({ bits, v, p });
  }
  rows.sort((a, b) => b.p - a.p || a.bits.localeCompare(b.bits));

  document.getElementById("stateVectorList").innerHTML = rows.slice(0, 64).map(r => `
    <div class="state-row">
      ${buildPhaseWheel(r.v)}
      <span class="state-ket">|${r.bits}⟩</span>
      <div class="state-amp-wrap">
        <span class="state-amp">${formatComplex(r.v, 3)}</span>
        <div class="amp-bar-track"><div class="amp-bar-fill" style="width:${(r.p * 100).toFixed(2)}%"></div></div>
      </div>
      <span class="state-prob">${(r.p * 100).toFixed(1)}%</span>
    </div>
  `).join("") || `<div style="color:var(--muted);font-size:11px;padding:6px;">No basis states above threshold.</div>`;
}

function renderHistogram() {
  const vec = appState.simResult.vector;
  const n = appState.qubits;
  const shots = appState.shots;
  document.getElementById("histSubtitle").textContent = `Ideal vs sampled (${shots} shots · ${appState.lsbOrder ? "LSB" : "MSB"})`;
  document.getElementById("histResetNotice").classList.toggle("hidden", !appState.simResult.hasReset);

  const idealMap = new Map();
  for (let i = 0; i < vec.length; i++) {
    const p = cAbs2(vec[i]);
    if (p < 1e-5) continue;
    let bits = i.toString(2).padStart(n, "0");
    if (appState.lsbOrder) bits = bits.split("").reverse().join("");
    idealMap.set(bits, p);
  }

  const sampledMap = new Map(appState.sampledCounts || []);
  const keys = Array.from(new Set([...idealMap.keys(), ...sampledMap.keys()]));
  keys.sort((a, b) => (idealMap.get(b) || 0) - (idealMap.get(a) || 0));

  document.getElementById("histogramList").innerHTML = keys.slice(0, 24).map(bits => {
    const ideal = (idealMap.get(bits) || 0) * 100;
    const cnt = sampledMap.get(bits) || 0;
    const samp = (cnt / shots) * 100;
    return `
      <div class="hist-row">
        <div class="hist-row-head">
          <span class="ket">|${bits}⟩</span>
          <span class="vals">Ideal ${ideal.toFixed(1)}% · Sampled ${cnt} (${samp.toFixed(1)}%)</span>
        </div>
        <div class="hist-track"><div class="hist-fill-ideal" style="width:${ideal.toFixed(1)}%"></div></div>
        <div class="hist-track"><div class="hist-fill-sampled" style="width:${samp.toFixed(1)}%"></div></div>
      </div>
    `;
  }).join("");
}

/* ==================== PRESETS & REFRESH ==================== */
function loadPreset(id) {
  const preset = PRESET_CIRCUITS.find(p => p.id === id);
  if (!preset) return;
  appState.title = preset.name;
  appState.activePresetId = preset.id;
  appState.qubits = preset.qubits;
  appState.columns = Math.max(preset.columns, 8);
  appState.operations = preset.ops.map(o => ({
    id: makeId(),
    gate: o.gate,
    column: o.column,
    qubits: [...o.qubits],
    params: o.params ? { ...o.params } : getDefaultParams(o.gate)
  }));
  appState.selectedOpId = null;
  appState.pending = [];
  appState.pendingColumn = null;
  document.getElementById("circuitTitleInput").value = appState.title;
  pushHistory();
  refreshAll(true);
  trackEvent("preset_loaded", { preset_id: preset.id, qubits: preset.qubits });
  setStatus(`Loaded ${preset.name}`);
}

function populatePresets() {
  const sel = document.getElementById("presetSelect");
  sel.innerHTML = `<option value="">Presets (43 circuits)…</option>`;
  PRESET_CATEGORIES.forEach(cat => {
    const group = document.createElement("optgroup");
    group.label = cat.label;
    PRESET_CIRCUITS.filter(p => p.category === cat.id).forEach(p => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.name} (${p.qubits}q)`;
      group.appendChild(opt);
    });
    if (group.children.length) sel.appendChild(group);
  });
}

/* ==================== DOCUMENTATION MODAL & HELP SYSTEM ==================== */
function renderLinksHtml(links = []) {
  if (!links.length) return "";
  return `<div class="doc-links">${links.map(l =>
    `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
  ).join("")}</div>`;
}

function openDocs(tab = "preset", focusId = null) {
  appState.activeDocTab = tab;
  trackEvent("docs_opened", { tab });
  if (tab === "gate") appState.docGateFocus = focusId || getSelectedOp()?.gate || appState.selectedGate;
  if (tab === "preset") appState.docPresetFocus = focusId || appState.activePresetId;
  if (tab === "guides" && focusId) appState.activeGuideId = focusId;
  document.getElementById("docsModal").classList.remove("hidden");
  renderDocsModal();
}

function closeDocs() {
  document.getElementById("docsModal").classList.add("hidden");
}

function renderGateDocDetail(gateKey) {
  const def = GATE_DEFS[gateKey];
  const doc = GATE_DOCS[gateKey];
  if (!def || !doc) return `<p>No documentation available for ${gateKey}.</p>`;
  const mat = def.matrix;
  const cols = mat[0].length;
  return `
    <div class="doc-badges">
      <span class="doc-badge color-${def.color}" style="background:var(--g-bg);border-color:var(--g-bd);color:var(--g-fg);">${def.label}</span>
      <span class="doc-badge">${def.qubits}-qubit gate</span>
      <span class="doc-badge">${GATE_CATEGORIES.find(c => c.id === def.category)?.label || def.category}</span>
      ${def.params ? `<span class="doc-badge amber">Parameterized</span>` : `<span class="doc-badge green">Fixed / Non-parametric</span>`}
    </div>
    <h3>${escapeHtml(def.name)} (${escapeHtml(def.label)})</h3>
    <p class="doc-callout">${escapeHtml(doc.plain)}</p>

    <h4>Action on Basis States</h4>
    <div class="doc-formula">${doc.basis.map(escapeHtml).join("  &nbsp;|&nbsp;  ")}</div>

    <h4>Matrix Representation</h4>
    <div class="matrix-view cols-${cols}" style="max-width:${cols === 4 ? "420px" : "260px"};margin-bottom:12px;">
      ${mat.flat().map(v => `<div class="matrix-cell">${escapeHtml(v)}</div>`).join("")}
    </div>

    <h4>Key Identities &amp; Rules</h4>
    <ul>${doc.identities.map(i => `<li><code>${escapeHtml(i)}</code></li>`).join("")}</ul>

    <h4>Physical / Hardware Implementation</h4>
    <p>${escapeHtml(doc.hardware)}</p>

    <h4>Common Use Cases</h4>
    <ul>${doc.uses.map(u => `<li>${escapeHtml(u)}</li>`).join("")}</ul>

    <p style="margin-top:12px;">
      <button class="btn sm primary" data-select-gate="${gateKey}">Select ${escapeHtml(def.label)} in Palette</button>
    </p>
    ${renderLinksHtml(doc.links)}
  `;
}

function renderPresetDocDetail(presetId) {
  const preset = PRESET_CIRCUITS.find(p => p.id === presetId);
  const doc = preset ? PRESET_DOCS[preset.id] : null;
  if (!preset || !doc) {
    const usedGates = [...new Set(appState.operations.map(o => o.gate))];
    return `
      <h3>Custom Circuit: ${escapeHtml(appState.title)}</h3>
      <p>You have a custom or modified circuit with <strong>${appState.qubits} qubits</strong> and <strong>${appState.operations.length} operations</strong>. Click any gate below to inspect its complete reference doc:</p>
      <div class="doc-links" style="border-top:0;margin-top:6px;">
        ${usedGates.length ? usedGates.map(g =>
          `<button class="btn sm ghost" data-open-gate-doc="${g}">${GATE_DEFS[g].label} — ${GATE_DEFS[g].name}</button>`
        ).join("") : `<span style="color:var(--muted);">No gates placed yet.</span>`}
      </div>
      <h4>Explore Preset Circuits &amp; Guides</h4>
      <p>
        <button class="btn sm primary" data-doc-jump="all-presets">Browse All 43 Presets</button>
        <button class="btn sm ghost" data-doc-jump="guides">Read Concept Guides (QKD, Lattices, Quantum Dots)</button>
      </p>
    `;
  }

  const catLabel = PRESET_CATEGORIES.find(c => c.id === preset.category)?.label || preset.category;
  const usedGates = [...new Set(preset.ops.map(o => o.gate))];
  const guideHint = preset.category === "qdots" ? "quantum_dots"
    : preset.category === "comms" ? "comms"
    : preset.category === "crypto" ? "cryptography"
    : preset.category === "foundations" ? "two_qubit_workshop"
    : "interference";

  return `
    <div class="doc-badges">
      <span class="doc-badge">${catLabel}</span>
      <span class="doc-badge">${preset.qubits} qubits</span>
      <span class="doc-badge">${preset.ops.filter(o => o.gate !== "BARRIER").length} gates</span>
      ${preset.rotationFree ? `<span class="doc-badge green">✓ No Rotational Gates</span>` : `<span class="doc-badge amber">Uses Rotations / Phase</span>`}
    </div>
    <h3>${escapeHtml(preset.name)}</h3>
    <p class="doc-callout">${escapeHtml(doc.summary)}</p>

    <h4>Step-by-Step Walkthrough</h4>
    <ol>${doc.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol>

    <h4>Key Insight</h4>
    <p>${escapeHtml(doc.insight)}</p>

    <h4>Gates Used in This Circuit (click for full docs)</h4>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
      ${usedGates.map(g =>
        `<button class="btn tiny ghost" data-open-gate-doc="${g}">${GATE_DEFS[g].label} · ${GATE_DEFS[g].name}</button>`
      ).join("")}
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${preset.id !== appState.activePresetId ? `<button class="btn sm primary" data-load-preset="${preset.id}">▶ Load This Circuit</button>` : ""}
      <button class="btn sm ghost" data-open-guide="${guideHint}">Read Deep-Dive Concept Guide →</button>
    </div>
    ${renderLinksHtml(doc.links)}
  `;
}

function renderDocsModal() {
  document.querySelectorAll(".docs-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.docTab === appState.activeDocTab);
  });
  const body = document.getElementById("docsModalBody");
  const tab = appState.activeDocTab;

  if (tab === "preset") {
    body.innerHTML = renderPresetDocDetail(appState.docPresetFocus || appState.activePresetId);
  } else if (tab === "gate") {
    const key = appState.docGateFocus || getSelectedOp()?.gate || appState.selectedGate;
    body.innerHTML = renderGateDocDetail(key);
  } else if (tab === "guides") {
    const active = CONCEPT_GUIDES.find(g => g.id === appState.activeGuideId) || CONCEPT_GUIDES[0];
    body.innerHTML = `
      <div class="guides-layout">
        <nav class="guides-nav" aria-label="Concept guide topics">
          ${CONCEPT_GUIDES.map(g => `
            <button class="guide-nav-item ${g.id === active.id ? "active" : ""}" data-select-guide="${g.id}">
              <small>${escapeHtml(g.tag)}</small>
              <strong>${escapeHtml(g.title)}</strong>
            </button>
          `).join("")}
        </nav>
        <article class="guide-article">${active.html}</article>
      </div>
    `;
  } else if (tab === "all-presets") {
    body.innerHTML = `
      <div class="docs-search-row">
        <input id="docPresetSearch" type="search" placeholder="Search 43 presets (e.g. bb84, quantum dot, swap, teleport, grover)…">
      </div>
      <div id="docPresetList"></div>
    `;
    const renderList = (q = "") => {
      const ql = q.trim().toLowerCase();
      document.getElementById("docPresetList").innerHTML = PRESET_CATEGORIES.map(cat => {
        const items = PRESET_CIRCUITS.filter(p =>
          p.category === cat.id && (!ql || p.name.toLowerCase().includes(ql) || p.desc.toLowerCase().includes(ql) || cat.label.toLowerCase().includes(ql))
        );
        if (!items.length) return "";
        return `
          <h4>${escapeHtml(cat.label)}</h4>
          <div class="docs-dir-grid">
            ${items.map(p => `
              <div class="docs-dir-card">
                <div class="docs-dir-card-head">
                  <strong>${escapeHtml(p.name)}</strong>
                  <span class="doc-badge ${p.rotationFree ? "green" : "amber"}">${p.qubits}q</span>
                </div>
                <p>${escapeHtml(p.desc)}</p>
                <div class="docs-dir-actions">
                  <button class="btn tiny primary" data-load-preset="${p.id}">▶ Load</button>
                  <button class="btn tiny ghost" data-open-preset-doc="${p.id}">Read Guide</button>
                </div>
              </div>
            `).join("")}
          </div>
        `;
      }).join("");
    };
    renderList();
    document.getElementById("docPresetSearch").addEventListener("input", e => renderList(e.target.value));
  } else if (tab === "all-gates") {
    body.innerHTML = `
      <div class="docs-search-row">
        <input id="docGateSearch" type="search" placeholder="Search all 49 gates (e.g. sswap, iswap, ccz, ecr, h, cx)…">
      </div>
      <div id="docGateGrid" class="docs-gate-grid"></div>
    `;
    const renderGrid = (q = "") => {
      const ql = q.trim().toLowerCase();
      document.getElementById("docGateGrid").innerHTML = GATE_ORDER.filter(k => {
        const d = GATE_DEFS[k];
        return !ql || k.toLowerCase().includes(ql) || d.label.toLowerCase().includes(ql) || d.name.toLowerCase().includes(ql) || d.desc.toLowerCase().includes(ql);
      }).map(k => {
        const d = GATE_DEFS[k];
        return `
          <div class="docs-gate-card color-${d.color}" data-open-gate-doc="${k}">
            <div class="docs-gate-card-head">
              <div class="docs-gate-sym">${escapeHtml(d.label)}</div>
              <div>
                <strong style="display:block;font-size:11.5px;color:var(--text);">${escapeHtml(d.name)}</strong>
                <span style="font-size:9.5px;color:var(--muted);">${d.qubits}q · ${d.category}</span>
              </div>
            </div>
            <p>${escapeHtml(d.desc)}</p>
          </div>
        `;
      }).join("");
    };
    renderGrid();
    document.getElementById("docGateSearch").addEventListener("input", e => renderGrid(e.target.value));
  }

  // Bind delegated interactive actions inside modal
  body.querySelectorAll("[data-load-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      loadPreset(btn.dataset.loadPreset);
      closeDocs();
      showToast(`Loaded ${PRESET_CIRCUITS.find(p => p.id === btn.dataset.loadPreset)?.name || "preset"}`);
    });
  });
  body.querySelectorAll("[data-open-gate-doc]").forEach(btn => {
    btn.addEventListener("click", () => openDocs("gate", btn.dataset.openGateDoc));
  });
  body.querySelectorAll("[data-open-preset-doc]").forEach(btn => {
    btn.addEventListener("click", () => openDocs("preset", btn.dataset.openPresetDoc));
  });
  body.querySelectorAll("[data-select-guide], [data-open-guide]").forEach(btn => {
    btn.addEventListener("click", () => {
      appState.activeGuideId = btn.dataset.selectGuide || btn.dataset.openGuide;
      openDocs("guides", appState.activeGuideId);
    });
  });
  body.querySelectorAll("[data-doc-jump]").forEach(btn => {
    btn.addEventListener("click", () => openDocs(btn.dataset.docJump));
  });
  body.querySelectorAll("[data-select-gate]").forEach(btn => {
    btn.addEventListener("click", () => {
      appState.selectedOpId = null;
      appState.selectedGate = btn.dataset.selectGate;
      renderGateLibrary();
      renderInspector();
      closeDocs();
      showToast(`Selected ${GATE_DEFS[btn.dataset.selectGate].name}`);
    });
  });
}

function refreshAll(resample = true) {
  runSimulation(resample);
  renderGateLibrary();
  renderInspector();
  renderCircuit();
  updateCode();
  updateHint();
}

/* ==================== EVENT WIRING ==================== */
function bindEvents() {
  // Title edit
  document.getElementById("circuitTitleInput").addEventListener("change", e => {
    appState.title = e.target.value.trim() || "Untitled Circuit";
    pushHistory();
  });

  // Search
  document.getElementById("gateSearch").addEventListener("input", e => {
    appState.searchQuery = e.target.value;
    renderGateLibrary();
  });

  // Presets
  document.getElementById("presetSelect").addEventListener("change", e => {
    if (e.target.value) {
      loadPreset(e.target.value);
      e.target.value = "";
    }
  });

  // Themes (persisted)
  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem("qc-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeSelect.value = savedTheme;
  }
  themeSelect.addEventListener("change", e => {
    document.documentElement.setAttribute("data-theme", e.target.value);
    localStorage.setItem("qc-theme", e.target.value);
    showToast(`Theme: ${e.target.options[e.target.selectedIndex].text}`);
  });

  // Shots
  document.getElementById("shotsSelect").addEventListener("change", e => {
    appState.shots = Number(e.target.value);
    updateCode();
    runSimulation(true);
  });

  // Undo / Redo / Clear / Run
  document.getElementById("undoBtn").addEventListener("click", undo);
  document.getElementById("redoBtn").addEventListener("click", redo);
  document.getElementById("clearBtn").addEventListener("click", () => {
    appState.operations = [];
    appState.selectedOpId = null;
    appState.pending = [];
    appState.pendingColumn = null;
    pushHistory();
    refreshAll(true);
    setStatus("Circuit cleared");
  });
  document.getElementById("runBtn").addEventListener("click", () => {
    runSimulation(true);
    trackEvent("simulation_run", { qubits: appState.qubits, gates: appState.operations.length });
    document.querySelector('[data-out-tab="state"]').click();
    setStatus(`Simulated ${appState.qubits}-qubit circuit (${appState.shots} shots)`);
    showToast("Simulation complete");
  });

  // Inspector controls
  document.getElementById("deleteSelectedOpBtn").addEventListener("click", () => {
    if (appState.selectedOpId) removeOp(appState.selectedOpId);
  });
  document.getElementById("matrixModeToggle").addEventListener("click", () => {
    appState.matrixNumeric = !appState.matrixNumeric;
    renderInspector();
  });
  document.getElementById("cancelPendingBtn").addEventListener("click", () => {
    appState.pending = [];
    appState.pendingColumn = null;
    renderCircuit();
    updateHint();
  });

  // Circuit toolbar
  document.getElementById("addQubitBtn").addEventListener("click", () => {
    if (appState.qubits >= 8) { showToast("Max 8 qubits for instant browser statevector"); return; }
    appState.qubits++;
    pushHistory();
    refreshAll(true);
  });
  document.getElementById("removeQubitBtn").addEventListener("click", () => {
    if (appState.qubits <= 1) return;
    appState.qubits--;
    appState.operations = appState.operations.filter(op => op.qubits.every(q => q < appState.qubits));
    appState.selectedOpId = null;
    pushHistory();
    refreshAll(true);
  });
  document.getElementById("addColBtn").addEventListener("click", () => {
    if (appState.columns >= 24) return;
    appState.columns++;
    renderCircuit();
  });
  document.getElementById("removeColBtn").addEventListener("click", () => {
    if (appState.columns <= 1) return;
    appState.columns--;
    appState.operations = appState.operations.filter(op => op.column < appState.columns);
    pushHistory();
    refreshAll(true);
  });
  document.getElementById("measureAllBtn").addEventListener("click", () => {
    const maxUsed = appState.operations.length ? Math.max(...appState.operations.map(o => o.column)) : -1;
    let col = maxUsed + 1;
    if (col >= appState.columns) {
      appState.columns = Math.min(24, col + 1);
      col = appState.columns - 1;
    }
    for (let q = 0; q < appState.qubits; q++) {
      if (!opAt(col, q)) {
        appState.operations.push({ id: makeId(), gate: "M", column: col, qubits: [q], params: {} });
      }
    }
    pushHistory();
    refreshAll(true);
    setStatus("Added measurements on all qubits");
  });
  document.getElementById("compactBtn").addEventListener("click", () => {
    const cols = [...new Set(appState.operations.map(o => o.column))].sort((a, b) => a - b);
    const map = new Map(cols.map((c, idx) => [c, idx]));
    appState.operations.forEach(op => { op.column = map.get(op.column); });
    appState.columns = Math.max(8, cols.length + 2);
    pushHistory();
    refreshAll(false);
    setStatus("Compacted empty steps");
  });

  // Export / Import JSON
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const data = JSON.stringify({
      title: appState.title,
      qubits: appState.qubits,
      columns: appState.columns,
      operations: appState.operations
    }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${appState.title.replace(/[^a-z0-9]+/gi, "_").toLowerCase() || "circuit"}.json`;
    a.click();
    showToast("Exported circuit JSON");
  });
  document.getElementById("importJsonBtn").addEventListener("click", () => {
    document.getElementById("importFileInput").click();
  });
  document.getElementById("importFileInput").addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.operations) || typeof parsed.qubits !== "number") throw new Error("Invalid format");
        appState.title = parsed.title || "Imported Circuit";
        appState.qubits = Math.min(8, Math.max(1, parsed.qubits));
        appState.columns = Math.min(24, Math.max(4, parsed.columns || 10));
        appState.operations = parsed.operations.map(o => ({ ...o, id: o.id || makeId() }));
        document.getElementById("circuitTitleInput").value = appState.title;
        pushHistory();
        refreshAll(true);
        showToast("Imported circuit");
      } catch {
        showToast("Invalid circuit JSON file");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  // Right panel tabs
  document.querySelectorAll(".output-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".output-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".out-pane").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`outTab-${tab.dataset.outTab}`).classList.add("active");
      appState.activeOutTab = tab.dataset.outTab;
    });
  });

  // SDK switcher
  document.querySelectorAll(".sdk-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".sdk-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      appState.activeSdk = pill.dataset.sdk;
      updateCode();
    });
  });

  // Copy & Download code
  document.getElementById("copyCodeBtn").addEventListener("click", async () => {
    const raw = document.querySelector("#codeBlock code").dataset.raw || "";
    try {
      await navigator.clipboard.writeText(raw);
      trackEvent("sdk_copied", { sdk: appState.activeSdk });
      showToast(`Copied ${SDK_META[appState.activeSdk].label.split("·")[1].trim()} code`);
    } catch {
      showToast("Copy failed — select code manually");
    }
  });
  document.getElementById("downloadCodeBtn").addEventListener("click", () => {
    const raw = document.querySelector("#codeBlock code").dataset.raw || "";
    const meta = SDK_META[appState.activeSdk];
    const blob = new Blob([raw], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `quantum_circuit.${meta.ext}`;
    a.click();
    trackEvent("sdk_downloaded", { sdk: appState.activeSdk });
    showToast(`Downloaded quantum_circuit.${meta.ext}`);
  });

  // State & Histogram toggles
  document.getElementById("lsbToggle").addEventListener("change", e => {
    appState.lsbOrder = e.target.checked;
    appState.sampledCounts = sampleHistogram(appState.simResult.vector, appState.qubits, appState.shots, appState.lsbOrder);
    renderStateAndBloch();
    renderHistogram();
  });
  document.getElementById("hideZeroToggle").addEventListener("change", e => {
    appState.hideZeroAmps = e.target.checked;
    renderStateAndBloch();
  });
  document.getElementById("resampleBtn").addEventListener("click", () => {
    appState.sampledCounts = sampleHistogram(appState.simResult.vector, appState.qubits, appState.shots, appState.lsbOrder);
    renderHistogram();
    showToast(`Re-sampled ${appState.shots} shots`);
  });

  // Docs modal triggers
  document.getElementById("docsBtn").addEventListener("click", () => openDocs("guides"));
  document.getElementById("gateDocBtn").addEventListener("click", () => openDocs("gate", getSelectedOp()?.gate || appState.selectedGate));
  document.getElementById("circuitDocBtn").addEventListener("click", () => openDocs("preset", appState.activePresetId));
  document.getElementById("closeDocsBtn").addEventListener("click", closeDocs);
  document.getElementById("docsModal").addEventListener("click", e => {
    if (e.target.id === "docsModal") closeDocs();
  });
  document.querySelectorAll(".docs-tab").forEach(tab => {
    tab.addEventListener("click", () => openDocs(tab.dataset.docTab));
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if (e.key === "Escape") {
      if (!document.getElementById("docsModal").classList.contains("hidden")) {
        closeDocs();
        return;
      }
      appState.pending = [];
      appState.pendingColumn = null;
      appState.selectedOpId = null;
      renderCircuit();
      renderInspector();
      renderGateLibrary();
      updateHint();
    } else if ((e.key === "Delete" || e.key === "Backspace") && appState.selectedOpId) {
      removeOp(appState.selectedOpId);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
    }
  });

  // Keep connectors aligned on resize
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => renderConnectorsAndBarriers())
      .observe(document.getElementById("circuitScroll"));
  }
  window.addEventListener("resize", renderConnectorsAndBarriers);
}

/* ==================== INIT ==================== */
populatePresets();
renderCategoryTabs();
bindEvents();
loadPreset("bell_phi_plus");
