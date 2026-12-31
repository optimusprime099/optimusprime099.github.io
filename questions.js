/* Verified 2,100+ Quantum Computing Interview Q&A Engine + 100-Question Quiz Builder
   Combines CURATED_QA + live simulator/codegen-verified questions across all topics.
*/

const QA_CATEGORIES = [
  "Fundamentals", "Interference", "Gates", "Circuits", "Scaling",
  "Comms", "Crypto", "Lattices", "Hardware", "Noise", "SDKs"
];

function _gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a;
}

function _modPow(base, exp, mod) {
  let res = 1; base %= mod;
  while (exp > 0) {
    if (exp & 1) res = (res * base) % mod;
    exp >>= 1;
    base = (base * base) % mod;
  }
  return res;
}

function _formatBytes(bytes) {
  const units = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];
  let val = bytes, u = 0;
  while (val >= 1024 && u < units.length - 1) { val /= 1024; u++; }
  return `${val >= 100 ? Math.round(val) : val.toFixed(1)} ${units[u]}`;
}

function _vecToKetLabel(vec, nQubits) {
  // Normalize away global phase from first nonzero entry
  let phase = null;
  for (const v of vec) {
    if (cAbs(v) > 1e-6) { phase = cScale(cConj(v), 1 / cAbs(v)); break; }
  }
  const terms = [];
  for (let i = 0; i < vec.length; i++) {
    const v = phase ? cMul(vec[i], phase) : vec[i];
    if (cAbs(v) < 1e-5) continue;
    const ket = `|${i.toString(2).padStart(nQubits, "0")}⟩`;
    const r = Math.abs(v.r) < 1e-5 ? 0 : v.r;
    const im = Math.abs(v.i) < 1e-5 ? 0 : v.i;
    let coeff = "";
    if (im === 0) coeff = Math.abs(r - 1) < 1e-4 ? "" : Math.abs(r + 1) < 1e-4 ? "−" : r.toFixed(3);
    else if (r === 0) coeff = Math.abs(im - 1) < 1e-4 ? "i" : Math.abs(im + 1) < 1e-4 ? "−i" : `${im.toFixed(3)}i`;
    else coeff = `(${formatComplex(v, 3)})`;
    terms.push(coeff + ket);
  }
  return terms.join(" + ").replace(/\+ −/g, "− ");
}

function _prepStateOps(label) {
  switch (label) {
    case "|0⟩": return [];
    case "|1⟩": return [{ gate: "X", column: -5, qubits: [0] }];
    case "|+⟩": return [{ gate: "H", column: -5, qubits: [0] }];
    case "|−⟩": return [{ gate: "X", column: -5, qubits: [0] }, { gate: "H", column: -4, qubits: [0] }];
    case "|i⟩": return [{ gate: "H", column: -5, qubits: [0] }, { gate: "S", column: -4, qubits: [0] }];
    case "|−i⟩": return [{ gate: "H", column: -5, qubits: [0] }, { gate: "SDG", column: -4, qubits: [0] }];
    default: return [];
  }
}

function buildQuestionBank() {
  const bank = [];
  const seen = new Set();
  const add = (item) => {
    const key = item.q.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    bank.push({
      id: bank.length + 1,
      cat: item.cat,
      diff: item.diff || "Intermediate",
      src: item.src || "Computed",
      q: item.q,
      a: item.a,
      short: item.short,
      d: item.d || null
    });
  };

  /* ---- 1. CURATED DEEP-DIVE BANK ---- */
  CURATED_QA.forEach(item => add({ ...item, src: "Curated" }));

  /* ---- 2. ALL 49 GATES: DOCS + MULTI-SDK CODE ---- */
  const sdkNames = [
    ["qiskit", "Qiskit", generateQiskit],
    ["cirq", "Google Cirq", generateCirq],
    ["qsharp", "Microsoft Q#", generateQSharp],
    ["braket", "Amazon Braket", generateBraket],
    ["guppy", "Quantinuum Guppy", generateGuppy],
    ["qasm2", "OpenQASM 2.0", generateQASM2],
    ["qasm3", "OpenQASM 3.0", generateQASM3]
  ];

  const extractGateLine = (code, sdk) => {
    const rawLines = code.split("\n").map(l => l.trim());
    if (sdk === "guppy") {
      const mainIdx = rawLines.findIndex(l => l.startsWith("def main("));
      const body = mainIdx >= 0 ? rawLines.slice(mainIdx + 1) : rawLines;
      const found = body.find(l =>
        l && !l.startsWith("#") && !/^q\d+\s*=\s*qubit\(\)/.test(l) &&
        !l.includes("Measure ") && !l.startsWith("em_result") && !l.startsWith("print(")
      );
      return found ? found.replace(/\s+#.*$/, "").trim() : "";
    }
    const lines = rawLines.filter(l => l && !l.startsWith("#") && !l.startsWith("//"));
    const matchers = {
      qiskit: l => l.startsWith("qc.") && !l.startsWith("qc.measure(range"),
      cirq: l => l.startsWith("circuit.append(") && !l.includes('key="result"'),
      qsharp: l => /^([A-Z]|set results|Adjoint|Controlled)/.test(l) && !l.includes("MResetEachZ") && !l.includes("ResetAll") && !l.startsWith("operation ") && !l.startsWith("use "),
      braket: l => l.startsWith("circuit.") && l !== "circuit = Circuit()",
      qasm2: l => !l.startsWith("OPENQASM") && !l.startsWith("include") && !l.startsWith("qreg") && !l.startsWith("creg") && !l.startsWith("gate ") && l !== "measure q -> c;",
      qasm3: l => !l.startsWith("OPENQASM") && !l.startsWith("include") && !l.startsWith("qubit") && !l.startsWith("bit") && l !== "c = measure q;"
    };
    const found = lines.find(matchers[sdk]);
    return found ? found.replace(/\s+(#|\/\/).*$/, "").trim() : "";
  };

  GATE_ORDER.forEach(key => {
    const def = GATE_DEFS[key];
    const doc = GATE_DOCS[key];
    if (!def || !doc) return;
    const qubits = Array.from({ length: def.qubits }, (_, i) => i);
    const params = getDefaultParams(key);
    const op = { gate: key, column: 0, qubits, params };

    add({
      cat: "Gates", diff: def.qubits === 1 ? "Beginner" : "Intermediate", src: "Gate Ref",
      q: `What does the ${def.name} (${def.label}) gate do?`,
      a: `${doc.plain} Basis action: ${doc.basis.join("; ")}.`,
      short: doc.basis[0]
    });
    add({
      cat: "Gates", diff: "Beginner", src: "Gate Ref",
      q: `How many qubits does the ${def.name} (${def.label}) gate act on, and which category is it in?`,
      a: `${def.name} acts on ${def.qubits} qubit${def.qubits > 1 ? "s" : ""} and belongs to the "${def.category}" category (${def.params ? "parameterized" : "fixed/non-parametric"}).`,
      short: `${def.qubits}-qubit (${def.category})`
    });
    add({
      cat: "Gates", diff: "Intermediate", src: "Gate Ref",
      q: `What is the basis-state transformation of the ${def.name} (${def.label}) gate?`,
      a: `${doc.basis.join("  |  ")}.`,
      short: doc.basis[0]
    });
    add({
      cat: "Gates", diff: "Intermediate", src: "Gate Ref",
      q: `Give a key algebraic identity or decomposition for the ${def.name} (${def.label}) gate.`,
      a: `${doc.identities.join("  |  ")}.`,
      short: doc.identities[0]
    });
    add({
      cat: "Hardware", diff: "Intermediate", src: "Gate Ref",
      q: `How is the ${def.name} (${def.label}) gate physically implemented on real quantum hardware?`,
      a: doc.hardware,
      short: doc.hardware.split(/[.;]/)[0]
    });
    add({
      cat: "Circuits", diff: "Beginner", src: "Gate Ref",
      q: `What are common algorithms or use cases for the ${def.name} (${def.label}) gate?`,
      a: doc.uses.join("; ") + ".",
      short: doc.uses[0]
    });

    // Multi-SDK code syntax questions (7 SDKs per gate!)
    sdkNames.forEach(([sdk, sdkLabel, fn]) => {
      if (sdk === "guppy" && (key === "I" || key === "BARRIER")) return;
      const line = extractGateLine(fn(Math.max(def.qubits, 1), [op], 1024), sdk);
      if (!line || line.startsWith("# Note:")) return;
      add({
        cat: "SDKs", diff: def.qubits > 2 ? "Advanced" : "Intermediate", src: "SDK Ref",
        q: `How do you write the ${def.name} (${def.label}) gate on qubit${def.qubits > 1 ? "s " + qubits.join(", ") : " 0"} in ${sdkLabel}?`,
        a: `In ${sdkLabel}: \`${line}\`.`,
        short: line
      });
    });
  });

  /* ---- 3. ALL 43 PRESET CIRCUITS (SIMULATOR-VERIFIED!) ---- */
  PRESET_CIRCUITS.forEach(p => {
    const doc = PRESET_DOCS[p.id];
    const metrics = computeCircuitMetrics(p.qubits, p.ops);
    const { vector } = simulateCircuit(p.qubits, p.ops);
    const bloch = getBlochVectors(vector, p.qubits);
    const minPurity = Math.min(...bloch.map(b => b.purity));
    const isEnt = p.qubits >= 2 && minPurity < 0.995;
    const topStates = vector.map((v, i) => ({
      ket: `|${i.toString(2).padStart(p.qubits, "0")}⟩`,
      pr: cAbs2(v)
    })).filter(x => x.pr > 0.005).sort((a, b) => b.pr - a.pr).slice(0, 4);
    const outcomeStr = topStates.map(x => `${x.ket}: ${(x.pr * 100).toFixed(1)}%`).join(", ");

    const catMap = {
      foundations: "Fundamentals", comms: "Comms", crypto: "Crypto",
      qdots: "Hardware", algorithms: "Circuits", advanced: "Circuits"
    };
    const pCat = catMap[p.category] || "Circuits";

    add({
      cat: pCat, diff: p.rotationFree ? "Beginner" : "Intermediate", src: "Preset Ref",
      q: `What is the purpose and summary of the "${p.name}" quantum circuit?`,
      a: `${doc.summary} Key insight: ${doc.insight}`,
      short: doc.summary.split(".")[0]
    });
    add({
      cat: pCat, diff: "Intermediate", src: "Preset Ref",
      q: `What are the ideal top measurement probabilities for "${p.name}" (MSB order)?`,
      a: `Ideal statevector probabilities: ${outcomeStr}.`,
      short: outcomeStr.split(",").slice(0, 2).join(", ")
    });
    add({
      cat: "Circuits", diff: "Beginner", src: "Preset Ref",
      q: `For the preset circuit "${p.name}", how many qubits, total active gates, and depth does it have?`,
      a: `${metrics.qubits} qubits, ${metrics.gates} active gates, circuit depth ${metrics.depth}, ${metrics.twoPlus} multi-qubit gates, and approximate T-count ${metrics.tCount}.`,
      short: `${metrics.qubits} qubits, ${metrics.gates} gates, depth ${metrics.depth}`
    });
    add({
      cat: "Scaling", diff: "Intermediate", src: "Preset Ref",
      q: `Is the final state of "${p.name}" separable or entangled?`,
      a: `${isEnt ? "Entangled" : "Separable"} (minimum single-qubit reduced purity Tr(ρ²) = ${minPurity.toFixed(2)}).`,
      short: isEnt ? "Entangled" : "Separable"
    });
    add({
      cat: pCat, diff: "Intermediate", src: "Preset Ref",
      q: `Walk through the step-by-step execution of "${p.name}".`,
      a: doc.steps.join(" "),
      short: doc.steps[0]
    });
    add({
      cat: pCat, diff: "Beginner", src: "Preset Ref",
      q: `Does the preset circuit "${p.name}" require continuous rotational gates (RX/RY/RZ)?`,
      a: p.rotationFree
        ? `No — "${p.name}" is built purely from discrete/fixed gates (no continuous RX/RY/RZ/U rotation angles needed).`
        : `Yes — "${p.name}" uses parameterized rotation or phase angles.`,
      short: p.rotationFree ? "No (discrete gates only)" : "Yes (uses rotation/phase angles)",
      d: ["Yes — requires at least 4 RX gates", "Only on ancilla qubits", "Cannot be simulated without continuous pulses"]
    });
  });

  /* ---- 4. SINGLE-QUBIT GATE × BASIS STATE (EXACT SIMULATOR) ---- */
  const s1Gates = ["I", "H", "X", "Y", "Z", "S", "SDG", "SX", "SXDG", "SY", "T", "TDG"];
  const basisStates = ["|0⟩", "|1⟩", "|+⟩", "|−⟩", "|i⟩", "|−i⟩"];
  s1Gates.forEach(g => {
    basisStates.forEach(st => {
      const ops = [..._prepStateOps(st), { gate: g, column: 0, qubits: [0] }];
      const { vector } = simulateCircuit(1, ops);
      const outKet = _vecToKetLabel(vector, 1);
      const p0 = (cAbs2(vector[0]) * 100).toFixed(0);
      const p1 = (cAbs2(vector[1]) * 100).toFixed(0);
      add({
        cat: "Gates", diff: ["|i⟩", "|−i⟩"].includes(st) || ["T", "TDG", "SX", "SXDG", "SY"].includes(g) ? "Advanced" : "Beginner",
        q: `Applying gate ${GATE_DEFS[g].label} to state ${st} produces what state (up to global phase)?`,
        a: `${GATE_DEFS[g].label}${st} = ${outKet} (measurement probs: P(0)=${p0}%, P(1)=${p1}%).`,
        short: outKet
      });
    });
  });

  /* ---- 5. 2-QUBIT & 3-QUBIT GATE × BASIS STATES ---- */
  const twoQGates = ["CX", "CY", "CZ", "SWAP", "SSWAP", "ISWAP", "ISWAPDG", "DCX", "ECR"];
  ["00", "01", "10", "11"].forEach(bits => {
    const prep = [];
    if (bits[0] === "1") prep.push({ gate: "X", column: -2, qubits: [0] });
    if (bits[1] === "1") prep.push({ gate: "X", column: -2, qubits: [1] });
    twoQGates.forEach(g => {
      const { vector } = simulateCircuit(2, [...prep, { gate: g, column: 0, qubits: [0, 1] }]);
      const out = _vecToKetLabel(vector, 2);
      add({
        cat: "Gates", diff: ["CX", "CZ", "SWAP"].includes(g) ? "Beginner" : "Advanced",
        q: `What is the output of ${GATE_DEFS[g].label} acting on |${bits}⟩ (q0=${bits[0]}, q1=${bits[1]})?`,
        a: `${GATE_DEFS[g].label}|${bits}⟩ = ${out}.`,
        short: out
      });
    });
  });

  ["CCX", "CCZ", "CSWAP"].forEach(g => {
    for (let i = 0; i < 8; i++) {
      const bits = i.toString(2).padStart(3, "0");
      const prep = [];
      for (let q = 0; q < 3; q++) if (bits[q] === "1") prep.push({ gate: "X", column: -2, qubits: [q] });
      const { vector } = simulateCircuit(3, [...prep, { gate: g, column: 0, qubits: [0, 1, 2] }]);
      const out = _vecToKetLabel(vector, 3);
      add({
        cat: "Gates", diff: "Intermediate",
        q: `What is the output of 3-qubit gate ${GATE_DEFS[g].label} acting on basis state |${bits}⟩?`,
        a: `${GATE_DEFS[g].label}|${bits}⟩ = ${out}.`,
        short: out
      });
    }
  });

  /* ---- 6. TWO-GATE & THREE-GATE SEQUENCE PREDICTOR ---- */
  const seqPool = ["H", "X", "Y", "Z", "S", "SDG"];
  ["|0⟩", "|1⟩", "|+⟩", "|−⟩"].forEach(init => {
    seqPool.forEach(g1 => {
      seqPool.forEach(g2 => {
        if (g1 === g2 && g1 !== "S" && g1 !== "SDG") return;
        const ops = [
          ..._prepStateOps(init),
          { gate: g1, column: 0, qubits: [0] },
          { gate: g2, column: 1, qubits: [0] }
        ];
        const { vector } = simulateCircuit(1, ops);
        const out = _vecToKetLabel(vector, 1);
        const p0 = (cAbs2(vector[0]) * 100).toFixed(0);
        const p1 = (cAbs2(vector[1]) * 100).toFixed(0);
        add({
          cat: "Circuits", diff: "Intermediate",
          q: `Starting from ${init}, what is the final state after applying ${GATE_DEFS[g1].label} followed by ${GATE_DEFS[g2].label}?`,
          a: `${GATE_DEFS[g2].label}·${GATE_DEFS[g1].label}${init} = ${out} (P(0)=${p0}%, P(1)=${p1}%).`,
          short: out
        });
      });
    });
  });

  /* ---- 7. BORN RULE & ROTATION PROBABILITY CALCULATIONS ---- */
  const angles = [
    ["0", 0], ["π/6 (30°)", Math.PI / 6], ["π/4 (45°)", Math.PI / 4],
    ["π/3 (60°)", Math.PI / 3], ["π/2 (90°)", Math.PI / 2], ["2π/3 (120°)", 2 * Math.PI / 3],
    ["3π/4 (135°)", 3 * Math.PI / 4], ["5π/6 (150°)", 5 * Math.PI / 6], ["π (180°)", Math.PI],
    ["4π/3 (240°)", 4 * Math.PI / 3], ["3π/2 (270°)", 3 * Math.PI / 2], ["5π/3 (300°)", 5 * Math.PI / 3]
  ];
  angles.forEach(([label, th]) => {
    const p1 = (Math.sin(th / 2) ** 2 * 100).toFixed(1);
    const p0 = (Math.cos(th / 2) ** 2 * 100).toFixed(1);
    const bz = Math.cos(th).toFixed(2);
    add({
      cat: "Fundamentals", diff: "Beginner",
      q: `After applying RY(${label}) to |0⟩, what is P(|1⟩)?`,
      a: `P(|1⟩) = sin²(θ/2) = ${p1}% (and P(|0⟩) = cos²(θ/2) = ${p0}%).`,
      short: `${p1}%`
    });
    add({
      cat: "Fundamentals", diff: "Beginner",
      q: `After applying RY(${label}) to |0⟩, what is P(|0⟩)?`,
      a: `P(|0⟩) = cos²(θ/2) = ${p0}% (and P(|1⟩) = sin²(θ/2) = ${p1}%).`,
      short: `${p0}%`
    });
    add({
      cat: "Fundamentals", diff: "Intermediate",
      q: `What is the Bloch sphere Z-coordinate ⟨Z⟩ for polar angle θ = ${label}?`,
      a: `⟨Z⟩ = cos(θ) = P(0) − P(1) = ${bz}.`,
      short: `${bz}`
    });
    add({
      cat: "Fundamentals", diff: "Intermediate",
      q: `After applying RX(${label}) to |0⟩, what is P(|1⟩)?`,
      a: `P(|1⟩) = sin²(θ/2) = ${p1}% (same polar split as RY, rotated around X-axis with −i phase).`,
      short: `${p1}%`
    });
  });

  // Explicit (α, β) Born rule normalization pairs
  const ampPairs = [
    ["3/5", "4/5", 0.36, 0.64], ["4/5", "3/5", 0.64, 0.36],
    ["5/13", "12/13", 25/169, 144/169], ["8/17", "15/17", 64/289, 225/289],
    ["1/√2", "1/√2", 0.5, 0.5], ["1/√3", "√(2/3)", 1/3, 2/3],
    ["1/2", "√3/2", 0.25, 0.75], ["√3/2", "1/2", 0.75, 0.25],
    ["1/√5", "2/√5", 0.2, 0.8], ["2/√5", "1/√5", 0.8, 0.2],
    ["1/√10", "3/√10", 0.1, 0.9], ["3/√10", "1/√10", 0.9, 0.1],
    ["1/√4", "√3/2", 0.25, 0.75], ["√(3/5)", "√(2/5)", 0.6, 0.4],
    ["√0.7", "√0.3", 0.7, 0.3], ["√0.85", "√0.15", 0.85, 0.15]
  ];
  ampPairs.forEach(([aStr, bStr, p0, p1]) => {
    add({
      cat: "Fundamentals", diff: "Beginner",
      q: `For the normalized qubit |ψ⟩ = ${aStr}|0⟩ + ${bStr}|1⟩, what are P(|0⟩) and P(|1⟩)?`,
      a: `By the Born rule: P(0) = |α|² = ${(p0 * 100).toFixed(1)}%, P(1) = |β|² = ${(p1 * 100).toFixed(1)}% (sum = 100%).`,
      short: `P(0)=${(p0 * 100).toFixed(1)}%, P(1)=${(p1 * 100).toFixed(1)}%`
    });
  });

  /* ---- 8. BLOCH SPHERE (x, y, z) FOR (θ, φ) PAIRS ---- */
  const thetas = [["π/4", Math.PI / 4], ["π/3", Math.PI / 3], ["π/2", Math.PI / 2], ["2π/3", 2 * Math.PI / 3], ["3π/4", 3 * Math.PI / 4]];
  const phis = [["0", 0], ["π/4", Math.PI / 4], ["π/2", Math.PI / 2], ["3π/4", 3 * Math.PI / 4], ["π", Math.PI], ["3π/2", 3 * Math.PI / 2]];
  thetas.forEach(([tL, th]) => {
    phis.forEach(([pL, ph]) => {
      const x = (Math.sin(th) * Math.cos(ph)).toFixed(2);
      const y = (Math.sin(th) * Math.sin(ph)).toFixed(2);
      const z = Math.cos(th).toFixed(2);
      add({
        cat: "Fundamentals", diff: "Advanced",
        q: `What are the Bloch sphere coordinates (x, y, z) for polar θ = ${tL} and azimuthal φ = ${pL}?`,
        a: `x = sin(θ)cos(φ) = ${x}, y = sin(θ)sin(φ) = ${y}, z = cos(θ) = ${z}.`,
        short: `(${x}, ${y}, ${z})`
      });
    });
  });

  /* ---- 9. QUANTUM INTERFERENCE CALCULATIONS ---- */
  const pathMags = [0.2, 0.3, 0.4, 0.5, 0.6, 0.707];
  const relPhases = [["0° (in phase)", 0], ["60°", Math.PI / 3], ["90°", Math.PI / 2], ["120°", 2 * Math.PI / 3], ["180° (opposite)", Math.PI]];
  pathMags.forEach(a => {
    relPhases.forEach(([pL, phi]) => {
      const direct = 2 * a * a;
      const interf = 2 * a * a * Math.cos(phi);
      const total = direct + interf;
      add({
        cat: "Interference", diff: "Intermediate",
        q: `Two paths each have amplitude ${a} meeting with relative phase ${pL}. What is the resulting probability P = |a + a·e^(iφ)|²?`,
        a: `Direct terms: 2·|a|² = ${direct.toFixed(3)}. Interference term: 2·a²·cos(φ) = ${interf.toFixed(3)}. Total probability P = ${total.toFixed(3)} (${(total * 100).toFixed(1)}%).`,
        short: `${(total * 100).toFixed(1)}%`
      });
      add({
        cat: "Interference", diff: "Advanced",
        q: `What is the Born-rule interference term 2·Re(α*β) for equal amplitudes ${a} at relative phase ${pL}?`,
        a: `2·Re(α*β) = 2·${a}²·cos(${pL}) = ${interf.toFixed(3)}.`,
        short: `${interf.toFixed(3)}`
      });
    });
  });

  /* ---- 10. BELL STATES UNDER PAULI ERRORS ---- */
  const bellIds = [
    ["|Φ⁺⟩", [{ gate: "H", column: 0, qubits: [0] }, { gate: "CX", column: 1, qubits: [0, 1] }]],
    ["|Φ⁻⟩", [{ gate: "X", column: 0, qubits: [0] }, { gate: "H", column: 1, qubits: [0] }, { gate: "CX", column: 2, qubits: [0, 1] }]],
    ["|Ψ⁺⟩", [{ gate: "H", column: 0, qubits: [0] }, { gate: "X", column: 0, qubits: [1] }, { gate: "CX", column: 1, qubits: [0, 1] }]],
    ["|Ψ⁻⟩", [{ gate: "X", column: 0, qubits: [0] }, { gate: "X", column: 0, qubits: [1] }, { gate: "H", column: 1, qubits: [0] }, { gate: "CX", column: 2, qubits: [0, 1] }]]
  ];
  const bellName = (vec) => {
    const p00 = cAbs(vec[0]) > 0.1;
    const sign = p00 ? (vec[0].r * vec[3].r > 0 ? "+" : "−") : (vec[1].r * vec[2].r > 0 ? "+" : "−");
    return p00 ? `|Φ${sign}⟩` : `|Ψ${sign}⟩`;
  };
  bellIds.forEach(([name, prep]) => {
    ["X", "Y", "Z"].forEach(err => {
      [0, 1].forEach(q => {
        const { vector } = simulateCircuit(2, [...prep, { gate: err, column: 5, qubits: [q] }]);
        const resultBell = bellName(vector);
        add({
          cat: "Comms", diff: "Intermediate",
          q: `Applying Pauli-${err} to qubit q${q} of Bell state ${name} transforms it into which Bell state (up to global phase)?`,
          a: `${err}_q${q} ${name} = ${resultBell} (local Pauli gates map the 4 Bell states into each other — the foundation of Superdense Coding and Teleportation!).`,
          short: resultBell
        });
      });
    });
  });

  /* ---- 11. MULTI-QUBIT HILBERT SPACE & SCALING ---- */
  for (let n = 2; n <= 40; n++) {
    const states = 2 ** n;
    const couplers = (n * (n - 1)) / 2;
    if (n <= 30) {
      add({
        cat: "Scaling", diff: "Beginner",
        q: `How many computational basis states span an ${n}-qubit Hilbert space?`,
        a: `2^${n} = ${states.toLocaleString()} basis states.`,
        short: states.toLocaleString()
      });
    }
    if (n >= 4 && n <= 32) {
      const ram = _formatBytes(states * 16);
      add({
        cat: "Scaling", diff: "Intermediate",
        q: `Approximately how much RAM is needed to store a full double-precision statevector for ${n} qubits (16 bytes per complex amplitude)?`,
        a: `16 × 2^${n} bytes ≈ ${ram}.`,
        short: ram
      });
    }
    if (n >= 3 && n <= 24) {
      const dof = 2 * (states - 1);
      add({
        cat: "Scaling", diff: "Advanced",
        q: `How many real-valued independent parameters specify a pure ${n}-qubit quantum state (excluding normalization & global phase)?`,
        a: `2(2^${n} − 1) = ${dof.toLocaleString()} real parameters (vs only ${2 * n} for ${n} unentangled qubits).`,
        short: dof.toLocaleString()
      });
    }
    if (n >= 4 && n <= 40 && n % 2 === 0) {
      add({
        cat: "Scaling", diff: "Intermediate",
        q: `How many couplers are required for full all-to-all two-qubit connectivity among ${n} qubits?`,
        a: `n(n−1)/2 = ${n}×${n - 1}/2 = ${couplers.toLocaleString()} pairwise couplers.`,
        short: couplers.toLocaleString()
      });
    }
    if (n >= 2 && n <= 16) {
      const tomo = 4 ** n - 1;
      add({
        cat: "Scaling", diff: "Advanced",
        q: `How many independent measurement settings does full density-matrix state tomography require for ${n} qubits?`,
        a: `4^${n} − 1 = ${tomo.toLocaleString()} settings.`,
        short: tomo.toLocaleString()
      });
    }
    if (n >= 2 && n <= 20) {
      const entries = 4 ** n;
      add({
        cat: "Scaling", diff: "Intermediate",
        q: `What is the matrix size (rows × columns) of a general ${n}-qubit unitary gate?`,
        a: `2^${n} × 2^${n} = ${states.toLocaleString()} × ${states.toLocaleString()} (${entries.toLocaleString()} complex entries).`,
        short: `${states.toLocaleString()} × ${states.toLocaleString()}`
      });
    }
  }

  /* ---- 12. GROVER ITERATIONS SCALING ---- */
  for (let n = 2; n <= 36; n++) {
    const N = 2 ** n;
    const k = Math.max(1, Math.floor((Math.PI / 4) * Math.sqrt(N)));
    add({
      cat: "Circuits", diff: "Intermediate",
      q: `For an unsorted search space of ${n} qubits (N = 2^${n} = ${N.toLocaleString()}), approximately how many Grover iterations maximize success probability?`,
      a: `k ≈ ⌊(π/4)·√N⌋ = ${k.toLocaleString()} iterations (compared to ~${Math.round(N / 2).toLocaleString()} average classical queries).`,
      short: `~${k.toLocaleString()} iterations`
    });
  }

  /* ---- 13. SHOR'S ALGORITHM PERIOD FINDING ---- */
  const shorTargets = [15, 21, 33, 35, 39, 51, 55, 77, 85, 91];
  shorTargets.forEach(N => {
    let added = 0;
    for (let a = 2; a < N && added < 8; a++) {
      if (_gcd(a, N) !== 1) continue;
      let r = 1;
      while (r < N && _modPow(a, r, N) !== 1) r++;
      if (r < 2 || r > 24) continue;
      const works = r % 2 === 0 && _modPow(a, r / 2, N) !== N - 1;
      const f1 = works ? _gcd(_modPow(a, r / 2, N) - 1, N) : 1;
      const f2 = works ? _gcd(_modPow(a, r / 2, N) + 1, N) : 1;
      add({
        cat: "Crypto", diff: "Advanced",
        q: `In Shor's algorithm for N = ${N} with base a = ${a}, what is the multiplicative period r of f(x) = ${a}^x mod ${N}?`,
        a: `The smallest positive r with ${a}^r ≡ 1 (mod ${N}) is r = ${r}.${works && f1 > 1 && f1 < N ? ` Since r is even, gcd(${a}^(${r / 2})±1, ${N}) gives factors ${f1} and ${f2}!` : " (Here r is odd or trivial, so Shor picks another random a.)"}`,
        short: `r = ${r}`
      });
      added++;
    }
  });

  /* ---- 14. LATTICE CRYPTOGRAPHY & LWE NUMERICALS ---- */
  const latticeBases = [
    [2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 6], [5, 8], [5, 12],
    [6, 7], [6, 9], [6, 11], [7, 8], [7, 10], [8, 9], [8, 11], [9, 12], [10, 15], [11, 13]
  ];
  latticeBases.forEach(([u, v]) => {
    const l1 = Math.min(u, v), l2 = Math.max(u, v);
    add({
      cat: "Lattices", diff: "Intermediate",
      q: `For the 2D orthogonal lattice generated by v₁ = (${u}, 0) and v₂ = (0, ${v}), what are its successive minima λ₁ and λ₂?`,
      a: `λ₁ = ${l1} (shortest nonzero vector) and λ₂ = ${l2} (shortest second linearly independent direction). Safe unique-decoding error bound: ||e|| < ${(l1 / 2).toFixed(1)}.`,
      short: `λ₁ = ${l1}, λ₂ = ${l2}`
    });
    add({
      cat: "Lattices", diff: "Beginner",
      q: `What is the maximum error length ||e|| allowed for guaranteed closest-dot decryption when minimum lattice distance is λ₁ = ${l1}?`,
      a: `||e|| must be strictly less than λ₁ / 2 = ${(l1 / 2).toFixed(1)}.`,
      short: `< ${(l1 / 2).toFixed(1)}`
    });
  });

  [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 50, 100, 256, 512, 768, 1000].forEach(dim => {
    const nbr = dim <= 30 ? (3 ** dim - 1).toLocaleString() : `3^${dim} − 1 (astronomically huge!)`;
    add({
      cat: "Lattices", diff: "Intermediate",
      q: `In a ${dim}-dimensional lattice, how many immediate neighboring lattice points surround the origin (steps in {−1, 0, +1}^n \\ {0})?`,
      a: `3^n − 1 = ${nbr}.`,
      short: nbr
    });
  });

  // LWE modular arithmetic examples
  const lweMods = [7, 11, 13, 17, 19, 23, 29, 31];
  lweMods.forEach((q, idx) => {
    const a1 = (idx * 2 + 3) % q, a2 = (idx * 3 + 2) % q;
    const s1 = (idx % 4) + 1, s2 = ((idx + 2) % 3) + 1;
    const e = (idx % 2 === 0 ? 1 : -1);
    const b = (((a1 * s1 + a2 * s2 + e) % q) + q) % q;
    add({
      cat: "Lattices", diff: "Intermediate",
      q: `Compute the LWE sample b = (a·s + e) mod ${q} for a = [${a1}, ${a2}], s = [${s1}, ${s2}], and noise e = ${e}.`,
      a: `a·s = ${a1}×${s1} + ${a2}×${s2} = ${a1 * s1 + a2 * s2}. Adding e=${e} gives ${a1 * s1 + a2 * s2 + e} ≡ ${b} (mod ${q}).`,
      short: `b = ${b} (mod ${q})`
    });
  });

  // NIST ML-KEM & ML-DSA parameter sets
  const nistSets = [
    ["ML-KEM-512", "FIPS 203", "Level 1 (AES-128)", "800 B", "768 B", "1,632 B"],
    ["ML-KEM-768", "FIPS 203", "Level 3 (AES-192)", "1,184 B", "1,088 B", "2,400 B"],
    ["ML-KEM-1024", "FIPS 203", "Level 5 (AES-256)", "1,568 B", "1,568 B", "3,168 B"],
    ["ML-DSA-44", "FIPS 204", "Level 2", "1,312 B", "2,420 B (sig)", "2,560 B"],
    ["ML-DSA-65", "FIPS 204", "Level 3", "1,952 B", "3,309 B (sig)", "4,032 B"],
    ["ML-DSA-87", "FIPS 204", "Level 5", "2,592 B", "4,627 B (sig)", "4,896 B"]
  ];
  nistSets.forEach(([name, fips, lvl, pk, ct, sk]) => {
    add({
      cat: "Lattices", diff: "Intermediate",
      q: `What are the NIST standard, security level, and public-key size of ${name}?`,
      a: `${name} (${fips}) targets ${lvl} with public key ${pk}, ciphertext/signature ${ct}, and secret key ${sk}.`,
      short: `${fips}, ${lvl}, pk ${pk}`
    });
    add({
      cat: "Lattices", diff: "Advanced",
      q: `What is the ciphertext or signature size of ${name} (${fips})?`,
      a: `${name} has ciphertext/signature size ${ct} (public key ${pk}).`,
      short: ct
    });
  });

  /* ---- 15. NOISE, DECOHERENCE, TIMING & FIBER CALCULATIONS ---- */
  const t1s = [50, 100, 150, 200, 300, 400, 500];
  const tphis = [60, 100, 150, 200, 300, 500, 1000];
  t1s.forEach(t1 => {
    tphis.forEach(tp => {
      const t2 = 1 / (1 / (2 * t1) + 1 / tp);
      add({
        cat: "Noise", diff: "Intermediate",
        q: `If a qubit has T₁ = ${t1} µs and pure dephasing T_φ = ${tp} µs, what is its T₂ coherence time?`,
        a: `1/T₂ = 1/(2×${t1}) + 1/${tp} ⇒ T₂ = ${t2.toFixed(1)} µs (always ≤ 2T₁ = ${2 * t1} µs).`,
        short: `${t2.toFixed(1)} µs`
      });
    });
  });

  [20, 50, 100, 200, 500].forEach(t1 => {
    [10, 25, 50, 100, 200].forEach(t => {
      const p1 = Math.exp(-t / t1) * 100;
      add({
        cat: "Noise", diff: "Intermediate",
        q: `Under T₁ amplitude damping with T₁ = ${t1} µs, what fraction of an excited |1⟩ state remains after t = ${t} µs?`,
        a: `P₁(t) = e^(−${t}/${t1}) = ${p1.toFixed(1)}%.`,
        short: `${p1.toFixed(1)}%`
      });
    });
  });

  // Timing jitter at microwave freqs
  [4, 5, 6, 7, 8].forEach(ghz => {
    [0.5, 1, 2, 5, 10, 20].forEach(ps => {
      const deg = (360 * ghz * ps / 1000).toFixed(2);
      add({
        cat: "Noise", diff: "Intermediate",
        q: `For a ${ghz} GHz superconducting qubit, what phase error per gate results from ${ps} ps of timing jitter?`,
        a: `Δφ = 360° × ${ghz}×10⁹ Hz × ${ps}×10⁻¹² s = ${deg}°.`,
        short: `${deg}°`
      });
    });
  });

  // Optical fiber loss at 0.2 dB/km
  [5, 10, 25, 50, 75, 100, 150, 200, 300, 500].forEach(km => {
    const db = (0.2 * km).toFixed(1);
    const trans = (10 ** (-0.2 * km / 10) * 100);
    const transStr = trans >= 0.01 ? `${trans.toFixed(2)}%` : `${trans.toExponential(2)}%`;
    add({
      cat: "Comms", diff: "Intermediate",
      q: `In standard 1550 nm optical fiber (~0.2 dB/km loss), what are the attenuation and photon transmission over ${km} km?`,
      a: `Attenuation = 0.2 × ${km} = ${db} dB. Transmission = 10^(−${db}/10) ≈ ${transStr}.`,
      short: `${db} dB (${transStr})`
    });
  });

  // Surface code logical error rate scaling
  [0.001, 0.002, 0.005].forEach(p => {
    [0.01].forEach(pth => {
      [3, 5, 7, 9, 11, 13, 15].forEach(d => {
        const pl = (p / pth) ** ((d + 1) / 2);
        add({
          cat: "Noise", diff: "Advanced",
          q: `Estimate the surface-code scaling factor (p/p_th)^((d+1)/2) for physical error p = ${(p * 100).toFixed(1)}%, threshold p_th = 1%, and code distance d = ${d}.`,
          a: `(${p}/${pth})^(${(d + 1) / 2}) = ${pl.toExponential(2)}.`,
          short: pl.toExponential(2)
        });
      });
    });
  });

  // Gates per coherence time T2 / t_gate
  [50, 100, 200, 300, 500].forEach(t2us => {
    [20, 50, 100, 250, 500].forEach(tgns => {
      const gates = Math.floor((t2us * 1000) / tgns);
      add({
        cat: "Hardware", diff: "Beginner",
        q: `If a processor has T₂ = ${t2us} µs and gate duration ${tgns} ns, roughly how many sequential gates fit inside one coherence time?`,
        a: `T₂ / t_gate = ${(t2us * 1000).toLocaleString()} ns / ${tgns} ns = ${gates.toLocaleString()} gates.`,
        short: `${gates.toLocaleString()} gates`
      });
    });
  });

  /* ---- 16. QKD INTERCEPT-RESEND QBER & SWAP TEST OVERLAPS ---- */
  [10, 20, 25, 40, 50, 60, 75, 80, 100].forEach(pct => {
    const qber = (0.25 * pct).toFixed(2);
    add({
      cat: "Crypto", diff: "Intermediate",
      q: `In BB84 QKD, if Eve intercepts and resends ${pct}% of Alice's qubits in a random basis, what expected QBER do Alice and Bob observe?`,
      a: `QBER = 25% × (${pct}%/100) = ${qber}% error rate on sifted matching-basis bits (0% when Eve is absent!).`,
      short: `${qber}%`
    });
  });

  [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1].forEach(ov => {
    const p0 = ((1 + ov) / 2 * 100).toFixed(1);
    add({
      cat: "Circuits", diff: "Intermediate",
      q: `In the Quantum Swap Test, if two states have overlap |⟨ψ|φ⟩|² = ${ov}, what is P(ancilla = 0)?`,
      a: `P(0) = (1 + |⟨ψ|φ⟩|²)/2 = (1 + ${ov})/2 = ${p0}%.`,
      short: `${p0}%`
    });
  });

  /* ---- 17. MACH–ZEHNDER / RAMSEY INTERFEROMETER: H → P(φ) → H ---- */
  const mzAngles = [
    ["0", 0], ["π/6 (30°)", Math.PI / 6], ["π/4 (45°)", Math.PI / 4], ["π/3 (60°)", Math.PI / 3],
    ["π/2 (90°)", Math.PI / 2], ["2π/3 (120°)", 2 * Math.PI / 3], ["3π/4 (135°)", 3 * Math.PI / 4],
    ["5π/6 (150°)", 5 * Math.PI / 6], ["π (180°)", Math.PI], ["7π/6 (210°)", 7 * Math.PI / 6],
    ["5π/4 (225°)", 5 * Math.PI / 4], ["4π/3 (240°)", 4 * Math.PI / 3], ["3π/2 (270°)", 3 * Math.PI / 2],
    ["5π/3 (300°)", 5 * Math.PI / 3], ["7π/4 (315°)", 7 * Math.PI / 4]
  ];
  mzAngles.forEach(([label, phi]) => {
    const p0 = (Math.cos(phi / 2) ** 2 * 100).toFixed(1);
    const p1 = (Math.sin(phi / 2) ** 2 * 100).toFixed(1);
    add({
      cat: "Interference", diff: "Intermediate",
      q: `In a Ramsey / Mach–Zehnder circuit H → P(${label}) → H starting from |0⟩, what is P(|0⟩)?`,
      a: `P(|0⟩) = cos²(φ/2) = ${p0}% (and P(|1⟩) = sin²(φ/2) = ${p1}%).`,
      short: `${p0}%`
    });
    add({
      cat: "Interference", diff: "Intermediate",
      q: `In a Ramsey / Mach–Zehnder circuit H → P(${label}) → H starting from |0⟩, what is P(|1⟩)?`,
      a: `P(|1⟩) = sin²(φ/2) = ${p1}% (and P(|0⟩) = cos²(φ/2) = ${p0}%).`,
      short: `${p1}%`
    });
  });

  /* ---- 18. THREE-GATE CLIFFORD SEQUENCES (EXACT SIMULATOR) ---- */
  const triSeqs = [
    ["H", "S", "H"], ["H", "SDG", "H"], ["H", "Z", "H"], ["H", "X", "H"], ["H", "Y", "H"],
    ["H", "T", "H"], ["X", "H", "Z"], ["X", "H", "S"], ["H", "S", "S"], ["H", "Z", "S"],
    ["S", "H", "S"], ["S", "H", "Z"], ["Z", "H", "X"], ["Y", "H", "Z"], ["H", "SX", "H"],
    ["X", "S", "H"], ["Z", "S", "H"], ["H", "S", "Z"], ["H", "SDG", "Z"], ["H", "T", "T"]
  ];
  ["|0⟩", "|1⟩", "|+⟩", "|−⟩"].forEach(init => {
    triSeqs.forEach(([g1, g2, g3]) => {
      const ops = [
        ..._prepStateOps(init),
        { gate: g1, column: 0, qubits: [0] },
        { gate: g2, column: 1, qubits: [0] },
        { gate: g3, column: 2, qubits: [0] }
      ];
      const { vector } = simulateCircuit(1, ops);
      const out = _vecToKetLabel(vector, 1);
      const p0 = (cAbs2(vector[0]) * 100).toFixed(0);
      const p1 = (cAbs2(vector[1]) * 100).toFixed(0);
      add({
        cat: "Circuits", diff: "Advanced",
        q: `Starting from ${init}, what state results after the 3-gate sequence ${GATE_DEFS[g1].label} → ${GATE_DEFS[g2].label} → ${GATE_DEFS[g3].label}?`,
        a: `${GATE_DEFS[g3].label}·${GATE_DEFS[g2].label}·${GATE_DEFS[g1].label}${init} = ${out} (P(0)=${p0}%, P(1)=${p1}%).`,
        short: out
      });
    });
  });

  /* ---- 19. TWO-QUBIT ENTANGLING CIRCUITS ON ALL BASIS INPUTS ---- */
  const entCircs = [
    ["H(0) then CX(0,1)", [{ gate: "H", column: 0, qubits: [0] }, { gate: "CX", column: 1, qubits: [0, 1] }]],
    ["H(1) then CX(1,0)", [{ gate: "H", column: 0, qubits: [1] }, { gate: "CX", column: 1, qubits: [1, 0] }]],
    ["H(0), H(1) then CZ(0,1)", [{ gate: "H", column: 0, qubits: [0] }, { gate: "H", column: 0, qubits: [1] }, { gate: "CZ", column: 1, qubits: [0, 1] }]],
    ["H(0) then SSWAP(0,1)", [{ gate: "H", column: 0, qubits: [0] }, { gate: "SSWAP", column: 1, qubits: [0, 1] }]],
    ["H(0) then ISWAP(0,1)", [{ gate: "H", column: 0, qubits: [0] }, { gate: "ISWAP", column: 1, qubits: [0, 1] }]]
  ];
  ["00", "01", "10", "11"].forEach(bits => {
    const prep = [];
    if (bits[0] === "1") prep.push({ gate: "X", column: -2, qubits: [0] });
    if (bits[1] === "1") prep.push({ gate: "X", column: -2, qubits: [1] });
    entCircs.forEach(([label, ops]) => {
      const { vector } = simulateCircuit(2, [...prep, ...ops]);
      const out = _vecToKetLabel(vector, 2);
      add({
        cat: "Scaling", diff: "Intermediate",
        q: `Applying "${label}" to initial basis state |${bits}⟩ produces what final state (up to global phase)?`,
        a: `Result: ${out}.`,
        short: out
      });
    });
  });

  /* ---- 20. THERMAL EXCITATION & QUANTUM REPEATER HOPS ---- */
  const kB = 1.380649e-23;
  const h = 6.62607015e-34;
  [4, 5, 6, 8].forEach(ghz => {
    [0.015, 0.05, 0.1, 1, 4, 300].forEach(tempK => {
      const ratio = Math.exp(-(h * ghz * 1e9) / (kB * tempK));
      const p1 = ratio / (1 + ratio) * 100;
      const p1Str = p1 < 0.01 ? `${p1.toExponential(2)}%` : `${p1.toFixed(2)}%`;
      add({
        cat: "Hardware", diff: "Advanced",
        q: `For a ${ghz} GHz superconducting qubit at temperature ${tempK < 1 ? (tempK * 1000) + " mK" : tempK + " K"}, what is its thermal equilibrium |1⟩ population?`,
        a: `By Boltzmann statistics P(|1⟩) = 1/(1 + e^(hf/k_BT)) ≈ ${p1Str}. This explains why transmons require ~15 mK dilution refrigeration!`,
        short: p1Str
      });
    });
  });

  [100, 200, 400, 600, 1000].forEach(totalKm => {
    [2, 4, 5, 10].forEach(hops => {
      const segKm = totalKm / hops;
      const segDb = (0.2 * segKm).toFixed(1);
      const segTrans = (10 ** (-0.2 * segKm / 10) * 100).toFixed(2);
      add({
        cat: "Comms", diff: "Advanced",
        q: `A ${totalKm} km fiber link (~0.2 dB/km) is split into ${hops} equal quantum-repeater segments (${segKm} km each). What is the loss & transmission per segment?`,
        a: `Each ${segKm} km segment suffers ${segDb} dB loss (${segTrans}% transmission), dramatically beating direct end-to-end loss of ${(0.2 * totalKm).toFixed(1)} dB!`,
        short: `${segDb} dB (${segTrans}%)`
      });
    });
  });

  /* ---- 21. QUANTUM DOT / CRYOGENIC GATE MATRIX ENTRIES ---- */
  ["I", "H", "X", "Y", "Z", "S", "SDG", "T", "TDG", "SX", "SXDG", "SY"].forEach(g => {
    const def = GATE_DEFS[g];
    [[0,0],[0,1],[1,0],[1,1]].forEach(([r, c]) => {
      add({
        cat: "Gates", diff: "Intermediate",
        q: `What is the entry at row ${r + 1}, column ${c + 1} (element [${r}][${c}]) of the ${def.name} (${def.label}) matrix?`,
        a: `The (${r + 1}, ${c + 1}) matrix element of ${def.label} is ${def.matrix[r][c]}.`,
        short: def.matrix[r][c]
      });
    });
  });

  /* ---- 22. ADDITIONAL LATTICE POLYNOMIAL & MODULAR CHECKS ---- */
  const lweMods2 = [13, 17, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
  lweMods2.forEach((q, i) => {
    const s = [i % 5 + 1, (i + 3) % 4 + 1, (i + 1) % 3 + 1];
    const a = [(i * 3 + 4) % q, (i * 5 + 1) % q, (i * 2 + 7) % q];
    const e = i % 2 === 0 ? 2 : -2;
    const dot = a[0] * s[0] + a[1] * s[1] + a[2] * s[2];
    const b = (((dot + e) % q) + q) % q;
    add({
      cat: "Lattices", diff: "Advanced",
      q: `In a 3D LWE instance mod ${q}, compute b = (a·s + e) mod ${q} for a=[${a.join(",")}], s=[${s.join(",")}], e=${e}.`,
      a: `a·s = ${dot}. Adding e=${e} gives ${dot + e} ≡ ${b} (mod ${q}).`,
      short: `b = ${b} (mod ${q})`
    });
    add({
      cat: "Lattices", diff: "Intermediate",
      q: `For modulus q = ${q} in binary LWE (Regev PKE), what is the encoding midpoint ⌊q/2⌋ used for bit m = 1?`,
      a: `⌊${q}/2⌋ = ${Math.floor(q / 2)}. Decryption recovers m = 0 near 0 and m = 1 near ${Math.floor(q / 2)} (mod ${q}).`,
      short: `${Math.floor(q / 2)}`
    });
  });

  return bank;
}

/* ==================== SMART 100-QUESTION MCQ QUIZ BUILDER ==================== */
function _shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuizSet(bank, options = {}) {
  const count = options.count || 100;
  const category = options.category || "all";
  const diff = options.diff || "all";

  let pool = bank.filter(item =>
    item.short &&
    (category === "all" || item.cat === category) &&
    (diff === "all" || item.diff === diff)
  );
  if (pool.length < count) {
    pool = bank.filter(item => item.short && (category === "all" || item.cat === category));
  }

  // Balanced selection across categories when category === "all"
  let chosen = [];
  if (category === "all") {
    const byCat = new Map();
    QA_CATEGORIES.forEach(c => byCat.set(c, _shuffle(pool.filter(x => x.cat === c))));
    let added = true;
    while (chosen.length < count && added) {
      added = false;
      for (const c of QA_CATEGORIES) {
        const list = byCat.get(c);
        if (list && list.length && chosen.length < count) {
          chosen.push(list.pop());
          added = true;
        }
      }
    }
    chosen = _shuffle(chosen);
  } else {
    chosen = _shuffle(pool).slice(0, count);
  }

  // Build plausible distractors strictly from same category & similar answer shape
  const shortByCat = new Map();
  QA_CATEGORIES.forEach(c => {
    const uniq = [...new Set(bank.filter(x => x.cat === c && x.short).map(x => x.short))];
    shortByCat.set(c, uniq);
  });
  const allShorts = [...new Set(bank.map(x => x.short).filter(Boolean))];

  return chosen.map((item, idx) => {
    const correct = String(item.short);
    let distractors = [];
    if (Array.isArray(item.d) && item.d.length >= 3) {
      distractors = item.d.filter(x => x !== correct).slice(0, 3);
    } else {
      const targetLen = correct.length;
      const shape = (s) => {
        if (/%/.test(s)) return "pct";
        if (/\|[01+\-i⟩]/.test(s)) return "ket";
        if (/\b(KB|MB|GB|TB|PB|EB|B)\b/.test(s)) return "bytes";
        if (/µs|ms|ns/.test(s)) return "time";
        if (/dB/.test(s)) return "db";
        if (/°/.test(s)) return "deg";
        if (/^r = /.test(s)) return "period";
        if (/^b = /.test(s)) return "lwe";
        if (/λ₁/.test(s)) return "lambda";
        if (/iterations/.test(s)) return "iter";
        if (/gates/.test(s)) return "gates";
        if (/×/.test(s)) return "mat";
        if (/\(|\)|;/.test(s)) return "code";
        return "other";
      };
      const targetShape = shape(correct);
      const catPool = (shortByCat.get(item.cat) || []).filter(s => s !== correct);
      const ranked = catPool
        .map(s => ({
          s,
          score: (shape(s) === targetShape ? 6 : 0)
            + (Math.abs(s.length - targetLen) < Math.max(10, targetLen * 0.5) ? 2 : 0)
            + Math.random()
        }))
        .sort((a, b) => b.score - a.score);
      distractors = ranked.map(x => x.s).slice(0, 3);
      if (distractors.length < 3) {
        const extra = _shuffle(allShorts.filter(s => s !== correct && !distractors.includes(s)));
        distractors.push(...extra.slice(0, 3 - distractors.length));
      }
    }

    const opts = _shuffle([correct, ...distractors]);
    return {
      num: idx + 1,
      id: item.id,
      cat: item.cat,
      diff: item.diff,
      q: item.q,
      explanation: item.a,
      options: opts,
      answerIndex: opts.indexOf(correct)
    };
  });
}

if (typeof module !== "undefined") {
  module.exports = { buildQuestionBank, buildQuizSet, QA_CATEGORIES };
}
