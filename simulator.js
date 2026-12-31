/* Exact Statevector Quantum Circuit Simulator & Bloch Sphere Analyzer */

function C(r, i = 0) { return { r, i }; }
function cAdd(a, b) { return { r: a.r + b.r, i: a.i + b.i }; }
function cMul(a, b) { return { r: a.r * b.r - a.i * b.i, i: a.r * b.i + a.i * b.r }; }
function cScale(a, s) { return { r: a.r * s, i: a.i * s }; }
function cConj(a) { return { r: a.r, i: -a.i }; }
function cAbs2(a) { return a.r * a.r + a.i * a.i; }
function cAbs(a) { return Math.hypot(a.r, a.i); }
function cArg(a) { return Math.atan2(a.i, a.r); }
function cExpI(angle) { return { r: Math.cos(angle), i: Math.sin(angle) }; }

function getDefaultParams(gate) {
  const def = GATE_DEFS[gate];
  if (!def || !def.params) return {};
  const out = {};
  def.params.forEach(p => { out[p.key] = p.default; });
  return out;
}

function getParamVal(opOrParams, key, fallback = 0) {
  const params = opOrParams?.params || opOrParams || {};
  return typeof params[key] === "number" && !Number.isNaN(params[key]) ? params[key] : fallback;
}

const KNOWN_PI_FRACS = [
  { val: 0, label: "0", py: "0", qasm: "0", qs: "0.0" },
  { val: Math.PI / 8, label: "π/8", py: "np.pi/8", qasm: "pi/8", qs: "PI() / 8.0" },
  { val: -Math.PI / 8, label: "−π/8", py: "-np.pi/8", qasm: "-pi/8", qs: "-PI() / 8.0" },
  { val: Math.PI / 6, label: "π/6", py: "np.pi/6", qasm: "pi/6", qs: "PI() / 6.0" },
  { val: -Math.PI / 6, label: "−π/6", py: "-np.pi/6", qasm: "-pi/6", qs: "-PI() / 6.0" },
  { val: Math.PI / 4, label: "π/4", py: "np.pi/4", qasm: "pi/4", qs: "PI() / 4.0" },
  { val: -Math.PI / 4, label: "−π/4", py: "-np.pi/4", qasm: "-pi/4", qs: "-PI() / 4.0" },
  { val: Math.PI / 3, label: "π/3", py: "np.pi/3", qasm: "pi/3", qs: "PI() / 3.0" },
  { val: -Math.PI / 3, label: "−π/3", py: "-np.pi/3", qasm: "-pi/3", qs: "-PI() / 3.0" },
  { val: Math.PI / 2, label: "π/2", py: "np.pi/2", qasm: "pi/2", qs: "PI() / 2.0" },
  { val: -Math.PI / 2, label: "−π/2", py: "-np.pi/2", qasm: "-pi/2", qs: "-PI() / 2.0" },
  { val: 2 * Math.PI / 3, label: "2π/3", py: "2*np.pi/3", qasm: "2*pi/3", qs: "2.0 * PI() / 3.0" },
  { val: -2 * Math.PI / 3, label: "−2π/3", py: "-2*np.pi/3", qasm: "-2*pi/3", qs: "-2.0 * PI() / 3.0" },
  { val: 3 * Math.PI / 4, label: "3π/4", py: "3*np.pi/4", qasm: "3*pi/4", qs: "3.0 * PI() / 4.0" },
  { val: -3 * Math.PI / 4, label: "−3π/4", py: "-3*np.pi/4", qasm: "-3*pi/4", qs: "-3.0 * PI() / 4.0" },
  { val: Math.PI, label: "π", py: "np.pi", qasm: "pi", qs: "PI()" },
  { val: -Math.PI, label: "−π", py: "-np.pi", qasm: "-pi", qs: "-PI()" },
  { val: 3 * Math.PI / 2, label: "3π/2", py: "3*np.pi/2", qasm: "3*pi/2", qs: "3.0 * PI() / 2.0" },
  { val: -3 * Math.PI / 2, label: "−3π/2", py: "-3*np.pi/2", qasm: "-3*pi/2", qs: "-3.0 * PI() / 2.0" },
  { val: 2 * Math.PI, label: "2π", py: "2*np.pi", qasm: "2*pi", qs: "2.0 * PI()" },
  { val: -2 * Math.PI, label: "−2π", py: "-2*np.pi", qasm: "-2*pi", qs: "-2.0 * PI()" }
];

function formatAngle(rad, mode = "label") {
  for (const f of KNOWN_PI_FRACS) {
    if (Math.abs(rad - f.val) < 1e-4) {
      return f[mode] ?? f.label;
    }
  }
  const num = Number(rad.toFixed(4));
  if (mode === "qs" && Number.isInteger(num)) return num.toFixed(1);
  return String(num);
}

function formatComplex(v, digits = 3) {
  const r = Math.abs(v.r) < 1e-7 ? 0 : v.r;
  const i = Math.abs(v.i) < 1e-7 ? 0 : v.i;
  if (r === 0 && i === 0) return "0";
  if (i === 0) return r.toFixed(digits);
  if (r === 0) return `${i.toFixed(digits)}i`;
  return `${r.toFixed(digits)}${i >= 0 ? "+" : "−"}${Math.abs(i).toFixed(digits)}i`;
}

function getSingleGateMatrix(gate, params = {}) {
  const th = getParamVal(params, "theta", Math.PI / 2);
  const ph = getParamVal(params, "phi", 0);
  const lm = getParamVal(params, "lambda", Math.PI / 2);
  const c = Math.cos(th / 2);
  const s = Math.sin(th / 2);
  const inv2 = 1 / Math.SQRT2;

  switch (gate) {
    case "I": return [[C(1), C(0)], [C(0), C(1)]];
    case "H": return [[C(inv2), C(inv2)], [C(inv2), C(-inv2)]];
    case "X": return [[C(0), C(1)], [C(1), C(0)]];
    case "Y": return [[C(0), C(0, -1)], [C(0, 1), C(0)]];
    case "Z": return [[C(1), C(0)], [C(0), C(-1)]];
    case "S": return [[C(1), C(0)], [C(0), C(0, 1)]];
    case "SDG": return [[C(1), C(0)], [C(0), C(0, -1)]];
    case "SX": return [[C(0.5, 0.5), C(0.5, -0.5)], [C(0.5, -0.5), C(0.5, 0.5)]];
    case "SXDG": return [[C(0.5, -0.5), C(0.5, 0.5)], [C(0.5, 0.5), C(0.5, -0.5)]];
    case "SY": return [[C(0.5, 0.5), C(-0.5, -0.5)], [C(0.5, 0.5), C(0.5, 0.5)]];
    case "T": return [[C(1), C(0)], [C(0), cExpI(Math.PI / 4)]];
    case "TDG": return [[C(1), C(0)], [C(0), cExpI(-Math.PI / 4)]];
    case "RX": return [[C(c), C(0, -s)], [C(0, -s), C(c)]];
    case "RY": return [[C(c), C(-s)], [C(s), C(c)]];
    case "RZ": return [[cExpI(-th / 2), C(0)], [C(0), cExpI(th / 2)]];
    case "P":
    case "U1": return [[C(1), C(0)], [C(0), cExpI(lm)]];
    case "U2": return [
      [C(inv2), cScale(cExpI(lm), -inv2)],
      [cScale(cExpI(ph), inv2), cScale(cExpI(ph + lm), inv2)]
    ];
    case "U3": return [
      [C(c), cScale(cExpI(lm), -s)],
      [cScale(cExpI(ph), s), cScale(cExpI(ph + lm), c)]
    ];
    default: return [[C(1), C(0)], [C(0), C(1)]];
  }
}

function getTwoGateMatrix(gate, params = {}) {
  const th = getParamVal(params, "theta", Math.PI / 2);
  const c = Math.cos(th / 2);
  const s = Math.sin(th / 2);
  const inv2 = 1 / Math.SQRT2;
  const zero = C(0), one = C(1);

  switch (gate) {
    case "SWAP":
      return [
        [one, zero, zero, zero],
        [zero, zero, one, zero],
        [zero, one, zero, zero],
        [zero, zero, zero, one]
      ];
    case "SSWAP":
      return [
        [one, zero, zero, zero],
        [zero, C(0.5, 0.5), C(0.5, -0.5), zero],
        [zero, C(0.5, -0.5), C(0.5, 0.5), zero],
        [zero, zero, zero, one]
      ];
    case "ISWAP":
      return [
        [one, zero, zero, zero],
        [zero, zero, C(0, 1), zero],
        [zero, C(0, 1), zero, zero],
        [zero, zero, zero, one]
      ];
    case "ISWAPDG":
      return [
        [one, zero, zero, zero],
        [zero, zero, C(0, -1), zero],
        [zero, C(0, -1), zero, zero],
        [zero, zero, zero, one]
      ];
    case "DCX":
      // CNOT(q0,q1) followed by CNOT(q1,q0) in |q0 q1> basis
      // |00>->|00>, |01>->|11>, |10>->|01>, |11>->|10>
      return [
        [one, zero, zero, zero],
        [zero, zero, one, zero],
        [zero, zero, zero, one],
        [zero, one, zero, zero]
      ];
    case "ECR":
      // Qiskit standard ECR(q0, q1) in |q0 q1> basis: (1/sqrt(2)) (X⊗I - Y⊗X) ... Wait:
      // Qiskit ECR matrix in q0=control (LSB), q1=target is: 1/sqrt(2) [[0,0,1,i],[0,0,i,1],[1,-i,0,0],[-i,1,0,0]]
      // In |q0 q1> MSB basis: RZX(pi/4)(q0,q1) * (X⊗I) * RZX(-pi/4)(q0,q1)
      return [
        [zero, zero, C(inv2), C(0, inv2)],
        [zero, zero, C(0, inv2), C(inv2)],
        [C(inv2), C(0, -inv2), zero, zero],
        [C(0, -inv2), C(inv2), zero, zero]
      ];
    case "RXX":
      return [
        [C(c), zero, zero, C(0, -s)],
        [zero, C(c), C(0, -s), zero],
        [zero, C(0, -s), C(c), zero],
        [C(0, -s), zero, zero, C(c)]
      ];
    case "RYY":
      return [
        [C(c), zero, zero, C(0, s)],
        [zero, C(c), C(0, -s), zero],
        [zero, C(0, -s), C(c), zero],
        [C(0, s), zero, zero, C(c)]
      ];
    case "RZZ": {
      const em = cExpI(-th / 2);
      const ep = cExpI(th / 2);
      return [
        [em, zero, zero, zero],
        [zero, ep, zero, zero],
        [zero, zero, ep, zero],
        [zero, zero, zero, em]
      ];
    }
    case "RZX":
      return [
        [C(c), C(0, -s), zero, zero],
        [C(0, -s), C(c), zero, zero],
        [zero, zero, C(c), C(0, s)],
        [zero, zero, C(0, s), C(c)]
      ];
    default:
      return null;
  }
}

function getNumericDisplayMatrix(gate, params = {}) {
  const s1 = ["I","H","X","Y","Z","S","SDG","SX","SXDG","SY","T","TDG","RX","RY","RZ","P","U1","U2","U3"];
  if (s1.includes(gate)) {
    return getSingleGateMatrix(gate, params).map(row => row.map(v => formatComplex(v, 3)));
  }
  const s2 = ["SWAP","SSWAP","ISWAP","ISWAPDG","DCX","ECR","RXX","RYY","RZZ","RZX"];
  if (s2.includes(gate)) {
    return getTwoGateMatrix(gate, params).map(row => row.map(v => formatComplex(v, 2)));
  }
  const ctrlMap = {
    CX: "X", CY: "Y", CZ: "Z", CH: "H", CS: "S", CSDG: "S†", CT: "T",
    CSX: "SX", CRX: "RX", CRY: "RY", CRZ: "RZ", CP: "P", CU: "U3"
  };
  if (ctrlMap[gate]) {
    const inner = getSingleGateMatrix(ctrlMap[gate] === "S†" ? "SDG" : ctrlMap[gate], params);
    const z = C(0), o = C(1);
    return [
      [o, z, z, z],
      [z, o, z, z],
      [z, z, inner[0][0], inner[0][1]],
      [z, z, inner[1][0], inner[1][1]]
    ].map(row => row.map(v => formatComplex(v, 2)));
  }
  return null;
}

function applySingleQubit(vec, nQubits, target, mat2) {
  const mask = 1 << (nQubits - 1 - target);
  const next = new Array(vec.length);
  for (let i = 0; i < vec.length; i++) {
    if (i & mask) continue;
    const j = i | mask;
    const v0 = vec[i], v1 = vec[j];
    next[i] = cAdd(cMul(mat2[0][0], v0), cMul(mat2[0][1], v1));
    next[j] = cAdd(cMul(mat2[1][0], v0), cMul(mat2[1][1], v1));
  }
  return next;
}

function applyMultiControlled(vec, nQubits, controls, target, mat2) {
  let ctrlMask = 0;
  for (const q of controls) ctrlMask |= 1 << (nQubits - 1 - q);
  const tgtMask = 1 << (nQubits - 1 - target);
  const next = vec.map(v => ({ r: v.r, i: v.i }));
  for (let i = 0; i < vec.length; i++) {
    if ((i & ctrlMask) !== ctrlMask || (i & tgtMask)) continue;
    const j = i | tgtMask;
    const v0 = vec[i], v1 = vec[j];
    next[i] = cAdd(cMul(mat2[0][0], v0), cMul(mat2[0][1], v1));
    next[j] = cAdd(cMul(mat2[1][0], v0), cMul(mat2[1][1], v1));
  }
  return next;
}

function applyTwoQubit(vec, nQubits, q0, q1, mat4) {
  const m0 = 1 << (nQubits - 1 - q0);
  const m1 = 1 << (nQubits - 1 - q1);
  const next = new Array(vec.length);
  for (let i = 0; i < vec.length; i++) {
    if ((i & m0) || (i & m1)) continue;
    const idx = [i, i | m1, i | m0, i | m0 | m1];
    const v = [vec[idx[0]], vec[idx[1]], vec[idx[2]], vec[idx[3]]];
    for (let r = 0; r < 4; r++) {
      let sum = C(0, 0);
      for (let c = 0; c < 4; c++) {
        sum = cAdd(sum, cMul(mat4[r][c], v[c]));
      }
      next[idx[r]] = sum;
    }
  }
  return next;
}

function applyControlledSwap(vec, nQubits, ctrl, a, b) {
  const mc = 1 << (nQubits - 1 - ctrl);
  const ma = 1 << (nQubits - 1 - a);
  const mb = 1 << (nQubits - 1 - b);
  const next = vec.map(v => ({ r: v.r, i: v.i }));
  for (let i = 0; i < vec.length; i++) {
    if (!(i & mc)) continue;
    const bitA = !!(i & ma);
    const bitB = !!(i & mb);
    if (!bitA && bitB) {
      const j = (i & ~mb) | ma;
      next[i] = vec[j];
      next[j] = vec[i];
    }
  }
  return next;
}

function applyResetQubit(vec, nQubits, target) {
  const mask = 1 << (nQubits - 1 - target);
  let p0 = 0;
  for (let i = 0; i < vec.length; i++) {
    if (!(i & mask)) p0 += cAbs2(vec[i]);
  }
  const keepZero = p0 >= 1 - 1e-9 ? true : (p0 <= 1e-9 ? false : Math.random() < p0);
  const norm = Math.sqrt(keepZero ? p0 : (1 - p0)) || 1;
  const next = Array.from({ length: vec.length }, () => C(0, 0));
  if (keepZero) {
    for (let i = 0; i < vec.length; i++) {
      if (!(i & mask)) next[i] = cScale(vec[i], 1 / norm);
    }
  } else {
    for (let i = 0; i < vec.length; i++) {
      if (i & mask) next[i & ~mask] = cScale(vec[i], 1 / norm);
    }
  }
  return next;
}

function simulateCircuit(nQubits, operations, options = {}) {
  const ordered = [...operations].sort((a, b) => a.column - b.column || (a.order || 0) - (b.order || 0));
  let vec = Array.from({ length: 1 << nQubits }, (_, i) => (i === 0 ? C(1) : C(0)));
  const measuredQubits = new Set();
  let hasReset = false;

  const ctrlGateMap = {
    CX: "X", CY: "Y", CZ: "Z", CH: "H", CS: "S", CSDG: "SDG", CT: "T",
    CSX: "SX", CRX: "RX", CRY: "RY", CRZ: "RZ", CP: "P", CU: "U3"
  };

  for (const op of ordered) {
    const g = op.gate;
    if (g === "BARRIER") continue;
    if (g === "M") {
      measuredQubits.add(op.qubits[0]);
      continue;
    }
    if (g === "RESET") {
      hasReset = true;
      if (options.applyReset !== false) {
        vec = applyResetQubit(vec, nQubits, op.qubits[0]);
      }
      continue;
    }
    if (ctrlGateMap[g]) {
      const m = getSingleGateMatrix(ctrlGateMap[g], op.params);
      vec = applyMultiControlled(vec, nQubits, [op.qubits[0]], op.qubits[1], m);
    } else if (g === "CCX") {
      vec = applyMultiControlled(vec, nQubits, [op.qubits[0], op.qubits[1]], op.qubits[2], getSingleGateMatrix("X"));
    } else if (g === "CCZ") {
      vec = applyMultiControlled(vec, nQubits, [op.qubits[0], op.qubits[1]], op.qubits[2], getSingleGateMatrix("Z"));
    } else if (g === "C3X") {
      vec = applyMultiControlled(vec, nQubits, [op.qubits[0], op.qubits[1], op.qubits[2]], op.qubits[3], getSingleGateMatrix("X"));
    } else if (g === "CSWAP") {
      vec = applyControlledSwap(vec, nQubits, op.qubits[0], op.qubits[1], op.qubits[2]);
    } else {
      const mat4 = getTwoGateMatrix(g, op.params);
      if (mat4) {
        vec = applyTwoQubit(vec, nQubits, op.qubits[0], op.qubits[1], mat4);
      } else {
        const mat2 = getSingleGateMatrix(g, op.params);
        vec = applySingleQubit(vec, nQubits, op.qubits[0], mat2);
      }
    }
  }

  return {
    vector: vec,
    measuredQubits: Array.from(measuredQubits).sort((a, b) => a - b),
    hasReset
  };
}

function getBlochVectors(vec, nQubits) {
  const results = [];
  for (let q = 0; q < nQubits; q++) {
    const mask = 1 << (nQubits - 1 - q);
    let rho00 = 0, rho11 = 0;
    let rho01 = C(0, 0);
    for (let i = 0; i < vec.length; i++) {
      if (i & mask) continue;
      const a0 = vec[i];
      const a1 = vec[i | mask];
      rho00 += cAbs2(a0);
      rho11 += cAbs2(a1);
      rho01 = cAdd(rho01, cMul(a0, cConj(a1)));
    }
    const bx = 2 * rho01.r;
    const by = -2 * rho01.i;
    const bz = rho00 - rho11;
    const rLen = Math.min(1, Math.hypot(bx, by, bz));
    const purity = Math.min(1, Math.max(0.5, 0.5 * (1 + rLen * rLen)));
    results.push({ qubit: q, bx, by, bz, p0: rho00, p1: rho11, purity, radius: rLen });
  }
  return results;
}

function sampleHistogram(vec, nQubits, shots = 1024, lsbFirst = false) {
  const probs = vec.map(v => cAbs2(v));
  const counts = {};
  for (let s = 0; s < shots; s++) {
    let r = Math.random();
    let idx = probs.length - 1;
    for (let i = 0; i < probs.length; i++) {
      r -= probs[i];
      if (r <= 0) { idx = i; break; }
    }
    let bits = idx.toString(2).padStart(nQubits, "0");
    if (lsbFirst) bits = bits.split("").reverse().join("");
    counts[bits] = (counts[bits] || 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

function computeCircuitMetrics(nQubits, operations) {
  const activeOps = operations.filter(op => op.gate !== "BARRIER");
  const qubitTime = new Array(nQubits).fill(0);
  let twoPlusCount = 0;
  let tCount = 0;
  let nonUnitaryCount = 0;

  const sorted = [...activeOps].sort((a, b) => a.column - b.column);
  for (const op of sorted) {
    const def = GATE_DEFS[op.gate];
    if (def?.nonUnitary) {
      nonUnitaryCount++;
      qubitTime[op.qubits[0]] += 1;
      continue;
    }
    if (op.qubits.length >= 2) twoPlusCount++;
    if (op.gate === "T" || op.gate === "TDG") tCount += 1;
    else if (op.gate === "CT") tCount += 2;
    else if (op.gate === "CCX" || op.gate === "CCZ" || op.gate === "CSWAP") tCount += 7;
    else if (op.gate === "C3X") tCount += 14;

    const maxT = Math.max(...op.qubits.map(q => qubitTime[q]));
    for (const q of op.qubits) qubitTime[q] = maxT + 1;
  }

  const depth = Math.max(0, ...qubitTime);
  return {
    qubits: nQubits,
    depth,
    gates: activeOps.length,
    twoPlus: twoPlusCount,
    tCount,
    nonUnitary: nonUnitaryCount
  };
}

if (typeof module !== "undefined") {
  module.exports = {
    C, cAdd, cMul, cScale, cConj, cAbs2, cAbs, cArg, cExpI,
    getSingleGateMatrix, getTwoGateMatrix, simulateCircuit, getBlochVectors,
    getDefaultParams, getParamVal, formatAngle, formatComplex, computeCircuitMetrics
  };
}
