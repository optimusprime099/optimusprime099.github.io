/* Comprehensive Quantum Gate & Operation Library + Algorithm Presets */

const GATE_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "pauli", label: "Pauli / Clifford" },
  { id: "rotation", label: "Rotations" },
  { id: "controlled", label: "Controlled" },
  { id: "entangling", label: "Entangling" },
  { id: "multi", label: "Multi-Qubit" },
  { id: "ops", label: "Circuit Ops" }
];

const GATE_DEFS = {
  // === Pauli & Clifford (Single-Qubit) ===
  I: {
    label: "I", name: "Identity", category: "pauli", color: "slate", qubits: 1,
    desc: "Leaves the qubit state unchanged (no-op / wire delay).",
    matrix: [["1", "0"], ["0", "1"]], role: ["gate"]
  },
  H: {
    label: "H", name: "Hadamard", category: "pauli", color: "blue", qubits: 1,
    desc: "Creates equal superposition: maps |0⟩ → |+⟩ and |1⟩ → |−⟩.",
    matrix: [["1/√2", "1/√2"], ["1/√2", "−1/√2"]], role: ["gate"]
  },
  X: {
    label: "X", name: "Pauli-X (NOT)", category: "pauli", color: "coral", qubits: 1,
    desc: "Bit-flip gate. Rotates by π around the Bloch X-axis.",
    matrix: [["0", "1"], ["1", "0"]], role: ["gate"]
  },
  Y: {
    label: "Y", name: "Pauli-Y", category: "pauli", color: "coral", qubits: 1,
    desc: "Combined bit & phase flip. Rotates by π around the Y-axis.",
    matrix: [["0", "−i"], ["i", "0"]], role: ["gate"]
  },
  Z: {
    label: "Z", name: "Pauli-Z", category: "pauli", color: "teal", qubits: 1,
    desc: "Phase-flip gate. Rotates by π around the Bloch Z-axis.",
    matrix: [["1", "0"], ["0", "−1"]], role: ["gate"]
  },
  S: {
    label: "S", name: "Phase (S / √Z)", category: "pauli", color: "teal", qubits: 1,
    desc: "π/2 phase shift around Z-axis (quarter-turn Clifford gate).",
    matrix: [["1", "0"], ["0", "i"]], role: ["gate"]
  },
  SDG: {
    label: "S†", name: "S Dagger", category: "pauli", color: "teal", qubits: 1,
    desc: "Inverse S gate: −π/2 phase shift around Z-axis.",
    matrix: [["1", "0"], ["0", "−i"]], role: ["gate"]
  },
  SX: {
    label: "√X", name: "Sqrt-X (SX)", category: "pauli", color: "coral", qubits: 1,
    desc: "Square root of Pauli-X; IBM native single-qubit pulse gate.",
    matrix: [["(1+i)/2", "(1−i)/2"], ["(1−i)/2", "(1+i)/2"]], role: ["gate"]
  },
  SXDG: {
    label: "√X†", name: "Sqrt-X Dagger", category: "pauli", color: "coral", qubits: 1,
    desc: "Inverse square root of Pauli-X gate.",
    matrix: [["(1−i)/2", "(1+i)/2"], ["(1+i)/2", "(1−i)/2"]], role: ["gate"]
  },
  SY: {
    label: "√Y", name: "Sqrt-Y (SY)", category: "pauli", color: "coral", qubits: 1,
    desc: "Square root of Pauli-Y (π/2 rotation around Y up to phase).",
    matrix: [["(1+i)/2", "−(1+i)/2"], ["(1+i)/2", "(1+i)/2"]], role: ["gate"]
  },
  T: {
    label: "T", name: "T Gate (π/8)", category: "pauli", color: "teal", qubits: 1,
    desc: "π/4 phase shift around Z. Key non-Clifford gate for universality.",
    matrix: [["1", "0"], ["0", "e^(iπ/4)"]], role: ["gate"]
  },
  TDG: {
    label: "T†", name: "T Dagger", category: "pauli", color: "teal", qubits: 1,
    desc: "Inverse T gate: −π/4 phase shift around Z-axis.",
    matrix: [["1", "0"], ["0", "e^(−iπ/4)"]], role: ["gate"]
  },

  // === Parameterized Single-Qubit Rotations ===
  RX: {
    label: "RX", name: "Rotate-X", category: "rotation", color: "violet", qubits: 1,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Continuous rotation by angle θ around the Bloch X-axis.",
    matrix: [["cos(θ/2)", "−i·sin(θ/2)"], ["−i·sin(θ/2)", "cos(θ/2)"]], role: ["gate"]
  },
  RY: {
    label: "RY", name: "Rotate-Y", category: "rotation", color: "violet", qubits: 1,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Continuous rotation by angle θ around the Bloch Y-axis.",
    matrix: [["cos(θ/2)", "−sin(θ/2)"], ["sin(θ/2)", "cos(θ/2)"]], role: ["gate"]
  },
  RZ: {
    label: "RZ", name: "Rotate-Z", category: "rotation", color: "violet", qubits: 1,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Continuous rotation by angle θ around the Bloch Z-axis.",
    matrix: [["e^(−iθ/2)", "0"], ["0", "e^(iθ/2)"]], role: ["gate"]
  },
  P: {
    label: "P", name: "Phase P(λ)", category: "rotation", color: "teal", qubits: 1,
    params: [{ key: "lambda", label: "λ", default: Math.PI / 4 }],
    desc: "Applies relative phase e^(iλ) to |1⟩ without altering |0⟩.",
    matrix: [["1", "0"], ["0", "e^(iλ)"]], role: ["gate"]
  },
  U1: {
    label: "U1", name: "U1(λ) Phase", category: "rotation", color: "violet", qubits: 1,
    params: [{ key: "lambda", label: "λ", default: Math.PI / 2 }],
    desc: "Legacy 1-parameter phase gate equivalent to P(λ).",
    matrix: [["1", "0"], ["0", "e^(iλ)"]], role: ["gate"]
  },
  U2: {
    label: "U2", name: "U2(φ, λ)", category: "rotation", color: "violet", qubits: 1,
    params: [
      { key: "phi", label: "φ", default: 0 },
      { key: "lambda", label: "λ", default: Math.PI }
    ],
    desc: "2-parameter gate creating an equal superposition with phases.",
    matrix: [["1/√2", "−e^(iλ)/√2"], ["e^(iφ)/√2", "e^(i(φ+λ))/√2"]], role: ["gate"]
  },
  U3: {
    label: "U", name: "Universal U(θ,φ,λ)", category: "rotation", color: "violet", qubits: 1,
    params: [
      { key: "theta", label: "θ", default: Math.PI / 2 },
      { key: "phi", label: "φ", default: 0 },
      { key: "lambda", label: "λ", default: Math.PI }
    ],
    desc: "Arbitrary single-qubit unitary gate (IBM U3 / U).",
    matrix: [["cos(θ/2)", "−e^(iλ)sin(θ/2)"], ["e^(iφ)sin(θ/2)", "e^(i(φ+λ))cos(θ/2)"]], role: ["gate"]
  },

  // === Controlled Two-Qubit Gates ===
  CX: {
    label: "CX", name: "CNOT (Controlled-X)", category: "controlled", color: "coral", qubits: 2,
    desc: "Flips target qubit when control qubit is |1⟩.",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","0","1"],["0","0","1","0"]],
    role: ["control", "target-x"]
  },
  CY: {
    label: "CY", name: "Controlled-Y", category: "controlled", color: "coral", qubits: 2,
    desc: "Applies Pauli-Y to target qubit when control is |1⟩.",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","0","−i"],["0","0","i","0"]],
    role: ["control", "target-box"], targetLabel: "Y"
  },
  CZ: {
    label: "CZ", name: "Controlled-Z", category: "controlled", color: "teal", qubits: 2,
    desc: "Symmetric phase flip on |11⟩ state (control & target interchangeable).",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","1","0"],["0","0","0","−1"]],
    role: ["control", "control-z"]
  },
  CH: {
    label: "CH", name: "Controlled-H", category: "controlled", color: "blue", qubits: 2,
    desc: "Applies Hadamard to target qubit when control is |1⟩.",
    matrix: [["I", "0"], ["0", "H"]],
    role: ["control", "target-box"], targetLabel: "H"
  },
  CS: {
    label: "CS", name: "Controlled-S", category: "controlled", color: "teal", qubits: 2,
    desc: "Applies phase i to |11⟩ (controlled √Z).",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","1","0"],["0","0","0","i"]],
    role: ["control", "target-box"], targetLabel: "S"
  },
  CSDG: {
    label: "CS†", name: "Controlled-S†", category: "controlled", color: "teal", qubits: 2,
    desc: "Applies phase −i to |11⟩ (inverse controlled S).",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","1","0"],["0","0","0","−i"]],
    role: ["control", "target-box"], targetLabel: "S†"
  },
  CT: {
    label: "CT", name: "Controlled-T", category: "controlled", color: "teal", qubits: 2,
    desc: "Applies phase e^(iπ/4) to |11⟩.",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","1","0"],["0","0","0","e^(iπ/4)"]],
    role: ["control", "target-box"], targetLabel: "T"
  },
  CSX: {
    label: "C√X", name: "Controlled-√X", category: "controlled", color: "coral", qubits: 2,
    desc: "Applies √X (SX) to target when control is |1⟩.",
    matrix: [["I", "0"], ["0", "√X"]],
    role: ["control", "target-box"], targetLabel: "√X"
  },
  CRX: {
    label: "CRX", name: "Controlled-RX", category: "controlled", color: "amber", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Applies RX(θ) to target qubit when control is |1⟩.",
    matrix: [["I", "0"], ["0", "RX(θ)"]],
    role: ["control", "target-box"], targetLabel: "RX"
  },
  CRY: {
    label: "CRY", name: "Controlled-RY", category: "controlled", color: "amber", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Applies RY(θ) to target qubit when control is |1⟩.",
    matrix: [["I", "0"], ["0", "RY(θ)"]],
    role: ["control", "target-box"], targetLabel: "RY"
  },
  CRZ: {
    label: "CRZ", name: "Controlled-RZ", category: "controlled", color: "amber", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Applies RZ(θ) to target qubit when control is |1⟩.",
    matrix: [["I", "0"], ["0", "RZ(θ)"]],
    role: ["control", "target-box"], targetLabel: "RZ"
  },
  CP: {
    label: "CP", name: "Controlled-Phase", category: "controlled", color: "amber", qubits: 2,
    params: [{ key: "lambda", label: "λ", default: Math.PI / 2 }],
    desc: "Applies e^(iλ) to |11⟩. Essential in QFT and phase estimation.",
    matrix: [["1","0","0","0"],["0","1","0","0"],["0","0","1","0"],["0","0","0","e^(iλ)"]],
    role: ["control", "target-box"], targetLabel: "P"
  },
  CU: {
    label: "CU", name: "Controlled-U(θ,φ,λ)", category: "controlled", color: "amber", qubits: 2,
    params: [
      { key: "theta", label: "θ", default: Math.PI / 2 },
      { key: "phi", label: "φ", default: 0 },
      { key: "lambda", label: "λ", default: Math.PI }
    ],
    desc: "Applies arbitrary U(θ,φ,λ) to target when control is |1⟩.",
    matrix: [["I", "0"], ["0", "U(θ,φ,λ)"]],
    role: ["control", "target-box"], targetLabel: "U"
  },

  // === Two-Qubit Entangling / Hardware-Native ===
  SWAP: {
    label: "SWAP", name: "SWAP", category: "entangling", color: "coral", qubits: 2,
    desc: "Exchanges the quantum states of two qubits.",
    matrix: [["1","0","0","0"],["0","0","1","0"],["0","1","0","0"],["0","0","0","1"]],
    role: ["swap", "swap"]
  },
  SSWAP: {
    label: "√SW", name: "Sqrt-SWAP", category: "entangling", color: "amber", qubits: 2,
    desc: "Square root of SWAP. Universal entangling two-qubit gate.",
    matrix: [["1","0","0","0"],["0","(1+i)/2","(1−i)/2","0"],["0","(1−i)/2","(1+i)/2","0"],["0","0","0","1"]],
    role: ["pair", "pair"], pairLabel: "√SW"
  },
  ISWAP: {
    label: "iSW", name: "iSWAP", category: "entangling", color: "amber", qubits: 2,
    desc: "Swaps |01⟩ and |10⟩ while multiplying them by i (Sycamore native).",
    matrix: [["1","0","0","0"],["0","0","i","0"],["0","i","0","0"],["0","0","0","1"]],
    role: ["pair", "pair"], pairLabel: "iSW"
  },
  ISWAPDG: {
    label: "iSW†", name: "iSWAP Dagger", category: "entangling", color: "amber", qubits: 2,
    desc: "Inverse iSWAP gate: swaps |01⟩ and |10⟩ with phase −i.",
    matrix: [["1","0","0","0"],["0","0","−i","0"],["0","−i","0","0"],["0","0","0","1"]],
    role: ["pair", "pair"], pairLabel: "iSW†"
  },
  DCX: {
    label: "DCX", name: "Double CNOT", category: "entangling", color: "amber", qubits: 2,
    desc: "Applies CNOT(q0,q1) followed by CNOT(q1,q0). Locally equiv. to iSWAP.",
    matrix: [["1","0","0","0"],["0","0","1","0"],["0","0","0","1"],["0","1","0","0"]],
    role: ["pair-dir", "pair-dir"], pairLabel: "DCX"
  },
  ECR: {
    label: "ECR", name: "Echoed Cross-Resonance", category: "entangling", color: "amber", qubits: 2,
    desc: "IBM Eagle/Heron native entangling gate: (ZX−IX)/√2.",
    matrix: [["0","0","1/√2","i/√2"],["0","0","i/√2","1/√2"],["1/√2","−i/√2","0","0"],["−i/√2","1/√2","0","0"]],
    role: ["pair-dir", "pair-dir"], pairLabel: "ECR"
  },
  RXX: {
    label: "RXX", name: "Ising XX(θ)", category: "entangling", color: "violet", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Two-qubit Ising interaction exp(−i θ/2 X⊗X). Trapped-ion native.",
    matrix: [["cos(θ/2)","0","0","−isin(θ/2)"],["0","cos(θ/2)","−isin(θ/2)","0"],["0","−isin(θ/2)","cos(θ/2)","0"],["−isin(θ/2)","0","0","cos(θ/2)"]],
    role: ["pair", "pair"], pairLabel: "XX"
  },
  RYY: {
    label: "RYY", name: "Ising YY(θ)", category: "entangling", color: "violet", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Two-qubit Ising interaction exp(−i θ/2 Y⊗Y).",
    matrix: [["cos(θ/2)","0","0","isin(θ/2)"],["0","cos(θ/2)","−isin(θ/2)","0"],["0","−isin(θ/2)","cos(θ/2)","0"],["isin(θ/2)","0","0","cos(θ/2)"]],
    role: ["pair", "pair"], pairLabel: "YY"
  },
  RZZ: {
    label: "RZZ", name: "Ising ZZ(θ)", category: "entangling", color: "teal", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Two-qubit Ising interaction exp(−i θ/2 Z⊗Z). Common in QAOA.",
    matrix: [["e^(−iθ/2)","0","0","0"],["0","e^(iθ/2)","0","0"],["0","0","e^(iθ/2)","0"],["0","0","0","e^(−iθ/2)"]],
    role: ["pair", "pair"], pairLabel: "ZZ"
  },
  RZX: {
    label: "RZX", name: "Cross-Resonance ZX(θ)", category: "entangling", color: "violet", qubits: 2,
    params: [{ key: "theta", label: "θ", default: Math.PI / 2 }],
    desc: "Two-qubit interaction exp(−i θ/2 Z⊗X).",
    matrix: [["RX(θ)", "0"], ["0", "RX(−θ)"]],
    role: ["pair-dir", "pair-dir"], pairLabel: "ZX"
  },

  // === Multi-Qubit Gates (3 & 4 Qubits) ===
  CCX: {
    label: "CCX", name: "Toffoli (CCNOT)", category: "multi", color: "coral", qubits: 3,
    desc: "Flips target qubit only if both control qubits are |1⟩.",
    matrix: [["I₆", "0"], ["0", "X"]],
    role: ["control", "control", "target-x"]
  },
  CCZ: {
    label: "CCZ", name: "Controlled-CZ", category: "multi", color: "teal", qubits: 3,
    desc: "Symmetric phase flip on |111⟩ state. Core Grover oracle gate.",
    matrix: [["I₇", "0"], ["0", "−1"]],
    role: ["control", "control", "control-z"]
  },
  CSWAP: {
    label: "CSW", name: "Fredkin (CSWAP)", category: "multi", color: "coral", qubits: 3,
    desc: "Swaps qubits 2 & 3 when control qubit 1 is |1⟩.",
    matrix: [["I₄", "0"], ["0", "SWAP"]],
    role: ["control", "swap", "swap"]
  },
  C3X: {
    label: "C3X", name: "3-Control X (MCX)", category: "multi", color: "coral", qubits: 4,
    desc: "Multi-controlled X gate: flips target if all 3 controls are |1⟩.",
    matrix: [["I₁₄", "0"], ["0", "X"]],
    role: ["control", "control", "control", "target-x"]
  },

  // === Circuit Operations (Non-Unitary & Structural) ===
  M: {
    label: "M", name: "Measure (Z-basis)", category: "ops", color: "slate", qubits: 1, nonUnitary: true,
    desc: "Projects qubit onto computational basis {|0⟩, |1⟩} and stores bit.",
    matrix: [["P₀=|0⟩⟨0|", "P₁=|1⟩⟨1|"]], role: ["measure"]
  },
  RESET: {
    label: "|0⟩", name: "Reset", category: "ops", color: "slate", qubits: 1, nonUnitary: true,
    desc: "Measures and deterministically resets qubit back to |0⟩.",
    matrix: [["|0⟩⟨0| + |0⟩⟨1|"]], role: ["reset"]
  },
  BARRIER: {
    label: "BAR", name: "Barrier", category: "ops", color: "slate", qubits: 1, structural: true,
    desc: "Prevents transpiler optimization across this column boundary.",
    matrix: [["No-op", "Fence"]], role: ["barrier"]
  }
};

const GATE_ORDER = [
  // Pauli / Clifford
  "I", "H", "X", "Y", "Z", "S", "SDG", "SX", "SXDG", "SY", "T", "TDG",
  // Rotations & Universal
  "RX", "RY", "RZ", "P", "U1", "U2", "U3",
  // Controlled
  "CX", "CY", "CZ", "CH", "CS", "CSDG", "CT", "CSX", "CRX", "CRY", "CRZ", "CP", "CU",
  // Entangling
  "SWAP", "SSWAP", "ISWAP", "ISWAPDG", "DCX", "ECR", "RXX", "RYY", "RZZ", "RZX",
  // Multi-qubit
  "CCX", "CCZ", "CSWAP", "C3X",
  // Circuit Ops
  "M", "RESET", "BARRIER"
];

const ANGLE_PRESETS = [
  { label: "−π", value: -Math.PI },
  { label: "−π/2", value: -Math.PI / 2 },
  { label: "−π/4", value: -Math.PI / 4 },
  { label: "0", value: 0 },
  { label: "π/4", value: Math.PI / 4 },
  { label: "π/2", value: Math.PI / 2 },
  { label: "π", value: Math.PI },
  { label: "3π/2", value: 3 * Math.PI / 2 },
  { label: "2π", value: 2 * Math.PI }
];

const PRESET_CATEGORIES = [
  { id: "foundations", label: "Foundations & 2Q (No Rotations)" },
  { id: "comms", label: "Quantum Communications (No Rotations)" },
  { id: "crypto", label: "Cryptography & QKD (No Rotations)" },
  { id: "qdots", label: "Quantum Dots & Spin Qubits (No Rotations)" },
  { id: "algorithms", label: "Classic Algorithms & QEC (No Rotations)" },
  { id: "advanced", label: "Advanced (With Rotations / Phase)" }
];

const PRESET_CIRCUITS = [
  /* ==================== FOUNDATIONS & 2Q (NO ROTATIONS) ==================== */
  {
    id: "bell_phi_plus",
    category: "foundations",
    name: "Bell State |Φ⁺⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Maximally entangled pair (|00⟩ + |11⟩) / √2",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "M", column: 3, qubits: [0] },
      { gate: "M", column: 3, qubits: [1] }
    ]
  },
  {
    id: "bell_phi_minus",
    category: "foundations",
    name: "Bell State |Φ⁻⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Maximally entangled pair (|00⟩ − |11⟩) / √2 with 180° relative phase",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] }
    ]
  },
  {
    id: "bell_psi_plus",
    category: "foundations",
    name: "Bell State |Ψ⁺⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Anti-correlated entangled pair (|01⟩ + |10⟩) / √2",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "CX", column: 1, qubits: [0, 1] }
    ]
  },
  {
    id: "bell_psi_minus",
    category: "foundations",
    name: "Bell Singlet |Ψ⁻⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Antisymmetric spin singlet (|01⟩ − |10⟩) / √2",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] }
    ]
  },
  {
    id: "swap_direct",
    category: "foundations",
    name: "SWAP Gate (|10⟩ → |01⟩)",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Exchanges states of q0 and q1 directly using the SWAP gate",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "SWAP", column: 2, qubits: [0, 1] },
      { gate: "M", column: 4, qubits: [0] },
      { gate: "M", column: 4, qubits: [1] }
    ]
  },
  {
    id: "swap_3cx",
    category: "foundations",
    name: "SWAP via 3 CNOTs (Identity)",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Constructs SWAP using CX(0,1) · CX(1,0) · CX(0,1) — exact hardware decomposition",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "CX", column: 3, qubits: [1, 0] },
      { gate: "CX", column: 4, qubits: [0, 1] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "M", column: 6, qubits: [0] },
      { gate: "M", column: 6, qubits: [1] }
    ]
  },
  {
    id: "cnot_test",
    category: "foundations",
    name: "CNOT Truth Table (|10⟩ → |11⟩)",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Control q0=|1⟩ flips target q1=|0⟩ → |11⟩",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "M", column: 4, qubits: [0] },
      { gate: "M", column: 4, qubits: [1] }
    ]
  },
  {
    id: "superposition",
    category: "foundations",
    name: "Uniform Superposition (4q)",
    qubits: 4,
    columns: 6,
    rotationFree: true,
    desc: "Equal amplitude (0.25) and 6.25% probability on all 16 basis states",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "H", column: 0, qubits: [3] }
    ]
  },
  {
    id: "interference_demo",
    category: "foundations",
    name: "Interference: H·H vs H·Z·H",
    qubits: 2,
    columns: 7,
    rotationFree: true,
    desc: "q0 constructively interferes back to |0⟩; q1 flips phase via Z and interferes to |1⟩",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "Z", column: 2, qubits: [1] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] }
    ]
  },
  {
    id: "phase_kickback",
    category: "foundations",
    name: "Phase Kickback",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Target |−⟩ kicks a 180° phase back onto the control qubit",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "H", column: 3, qubits: [0] },
      { gate: "H", column: 3, qubits: [1] }
    ]
  },

  /* ==================== QUANTUM COMMUNICATIONS (NO ROTATIONS) ==================== */
  {
    id: "teleport_1",
    category: "comms",
    name: "Quantum Teleportation (|1⟩)",
    qubits: 3,
    columns: 10,
    rotationFree: true,
    desc: "Teleports state |1⟩ from Alice (q0) to Bob (q2) with zero rotation gates",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "CX", column: 1, qubits: [1, 2] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [0, 1] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [1, 2] },
      { gate: "CZ", column: 7, qubits: [0, 2] },
      { gate: "M", column: 8, qubits: [2] }
    ]
  },
  {
    id: "teleport_plus",
    category: "comms",
    name: "Quantum Teleportation (|+⟩)",
    qubits: 3,
    columns: 10,
    rotationFree: true,
    desc: "Teleports superposition |+⟩ from q0 to q2; final H on q2 verifies 100% |0⟩",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "CX", column: 1, qubits: [1, 2] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [0, 1] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [1, 2] },
      { gate: "CZ", column: 7, qubits: [0, 2] },
      { gate: "BARRIER", column: 8, qubits: [0] },
      { gate: "H", column: 9, qubits: [2] }
    ]
  },
  {
    id: "superdense_00",
    category: "comms",
    name: "Superdense Coding (msg = 00)",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Sends 2 classical bits (00) with 1 qubit via shared Bell pair + identity I",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "I", column: 3, qubits: [0] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "CX", column: 5, qubits: [0, 1] },
      { gate: "H", column: 6, qubits: [0] }
    ]
  },
  {
    id: "superdense_01",
    category: "comms",
    name: "Superdense Coding (msg = 01)",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Sends 2 classical bits (01) with 1 qubit: Alice applies X before decoding",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "X", column: 3, qubits: [0] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "CX", column: 5, qubits: [0, 1] },
      { gate: "H", column: 6, qubits: [0] }
    ]
  },
  {
    id: "superdense_10",
    category: "comms",
    name: "Superdense Coding (msg = 10)",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Sends 2 classical bits (10) with 1 qubit: Alice applies Z before decoding",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "Z", column: 3, qubits: [0] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "CX", column: 5, qubits: [0, 1] },
      { gate: "H", column: 6, qubits: [0] }
    ]
  },
  {
    id: "superdense_11",
    category: "comms",
    name: "Superdense Coding (msg = 11)",
    qubits: 2,
    columns: 9,
    rotationFree: true,
    desc: "Sends 2 classical bits (11) with 1 qubit: Alice applies X then Z before decoding",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "X", column: 3, qubits: [0] },
      { gate: "Z", column: 4, qubits: [0] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [0, 1] },
      { gate: "H", column: 7, qubits: [0] }
    ]
  },
  {
    id: "entanglement_swap",
    category: "comms",
    name: "Entanglement Swapping (Repeater)",
    qubits: 4,
    columns: 9,
    rotationFree: true,
    desc: "Quantum repeater links Alice (q0) & Bob (q3) without them ever interacting directly",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "CX", column: 1, qubits: [2, 3] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [1, 2] },
      { gate: "H", column: 4, qubits: [1] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [2, 3] },
      { gate: "CZ", column: 7, qubits: [1, 3] }
    ]
  },
  {
    id: "ghz4",
    category: "comms",
    name: "4-Qubit GHZ Network State",
    qubits: 4,
    columns: 8,
    rotationFree: true,
    desc: "Multi-party entanglement (|0000⟩ + |1111⟩) / √2 for quantum networks",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "CX", column: 2, qubits: [1, 2] },
      { gate: "CX", column: 3, qubits: [2, 3] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "M", column: 5, qubits: [0] },
      { gate: "M", column: 5, qubits: [1] },
      { gate: "M", column: 5, qubits: [2] },
      { gate: "M", column: 5, qubits: [3] }
    ]
  },

  /* ==================== CRYPTOGRAPHY & QKD (NO ROTATIONS) ==================== */
  {
    id: "bb84_clean",
    category: "crypto",
    name: "BB84 QKD — Matching Bases (No Eve)",
    qubits: 2,
    columns: 7,
    rotationFree: true,
    desc: "q0 (Z-basis bit=1) and q1 (X-basis bit=1): Alice & Bob agree 100% with zero eavesdropping",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "H", column: 3, qubits: [1] },
      { gate: "M", column: 5, qubits: [0] },
      { gate: "M", column: 5, qubits: [1] }
    ]
  },
  {
    id: "bb84_eve",
    category: "crypto",
    name: "BB84 QKD — Eavesdropper (Eve) Detected",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Eve measures q1 in the wrong basis (simulated via CNOT to ancilla q0), disturbing X-basis state to 50/50 error",
    ops: [
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [1, 0] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "H", column: 5, qubits: [1] },
      { gate: "M", column: 6, qubits: [1] }
    ]
  },
  {
    id: "e91_qkd",
    category: "crypto",
    name: "E91 Entangled QKD (Singlet X-Check)",
    qubits: 2,
    columns: 7,
    rotationFree: true,
    desc: "Ekert-91 Bell singlet |Ψ⁻⟩: Alice & Bob measure in X-basis and always get perfectly opposite bits",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] }
    ]
  },
  {
    id: "b92_qkd",
    category: "crypto",
    name: "B92 Two-State QKD (|0⟩ vs |+⟩)",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "q0 sends bit 0 (|0⟩); q1 sends bit 1 (|+⟩). Non-orthogonal states let Bob infer bits unambiguously only on rare clicks",
    ops: [
      { gate: "I", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "H", column: 2, qubits: [0] },
      { gate: "M", column: 4, qubits: [0] },
      { gate: "M", column: 4, qubits: [1] }
    ]
  },
  {
    id: "secret_sharing_3",
    category: "crypto",
    name: "Quantum Secret Sharing (3-Party GHZ)",
    qubits: 3,
    columns: 7,
    rotationFree: true,
    desc: "Shares a parity-protected secret across Alice, Bob & Charlie using GHZ entanglement",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "CX", column: 2, qubits: [1, 2] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] },
      { gate: "H", column: 4, qubits: [2] }
    ]
  },
  {
    id: "shor_period2",
    category: "crypto",
    name: "Shor Concept: Period-2 Finder",
    qubits: 3,
    columns: 7,
    rotationFree: true,
    desc: "Rotation-free period-finding demo: f(x)=x mod 2 creates interference peaks at multiples of Q/r",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [1, 2] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] }
    ]
  },
  {
    id: "lwe_parity_toy",
    category: "crypto",
    name: "PQC Concept: Noisy Parity (LWE/SIS Toy)",
    qubits: 4,
    columns: 8,
    rotationFree: true,
    desc: "Illustrates linear mod-2 parity A·s + e: secret bit on q0, parity checks on q1..q2, tiny flip noise on q3",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 2] },
      { gate: "CX", column: 3, qubits: [1, 2] },
      { gate: "CX", column: 4, qubits: [0, 3] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "X", column: 6, qubits: [3] }
    ]
  },

  /* ==================== QUANTUM DOTS & SPIN QUBITS (NO ROTATIONS) ==================== */
  {
    id: "qdot_singlet",
    category: "qdots",
    name: "Quantum Dot: Singlet |S⟩ = |Ψ⁻⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Double-quantum-dot spin singlet ground state (|↑↓⟩ − |↓↑⟩)/√2 used in S–T₀ spin qubits",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] }
    ]
  },
  {
    id: "qdot_triplet0",
    category: "qdots",
    name: "Quantum Dot: Triplet |T₀⟩ = |Ψ⁺⟩",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Symmetric spin-zero triplet state (|↑↓⟩ + |↓↑⟩)/√2 — computational |1⟩ of an S–T₀ dot qubit",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "CX", column: 1, qubits: [0, 1] }
    ]
  },
  {
    id: "qdot_sqrt_swap_ent",
    category: "qdots",
    name: "Quantum Dot: √SWAP Entangler",
    qubits: 2,
    columns: 6,
    rotationFree: true,
    desc: "Single exchange-interaction pulse J(t) entangles |10⟩ → (|10⟩ + i|01⟩)/√2 inside two coupled dots",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "SSWAP", column: 2, qubits: [0, 1] }
    ]
  },
  {
    id: "qdot_exchange_swap",
    category: "qdots",
    name: "Quantum Dot: √SWAP · √SWAP = SWAP",
    qubits: 2,
    columns: 7,
    rotationFree: true,
    desc: "Two consecutive √SWAP exchange pulses fully swap the spin of quantum dot 0 into dot 1",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "SSWAP", column: 2, qubits: [0, 1] },
      { gate: "SSWAP", column: 3, qubits: [0, 1] },
      { gate: "M", column: 5, qubits: [0] },
      { gate: "M", column: 5, qubits: [1] }
    ]
  },
  {
    id: "qdot_psb_readout",
    category: "qdots",
    name: "Quantum Dot: Pauli Spin Blockade Readout",
    qubits: 2,
    columns: 8,
    rotationFree: true,
    desc: "Prepares singlet |S⟩ then applies Bell analyzer (CX+H) to map |S⟩ deterministically to |11⟩ for charge sensing",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "CX", column: 4, qubits: [0, 1] },
      { gate: "H", column: 5, qubits: [0] }
    ]
  },
  {
    id: "qdot_chain_3",
    category: "qdots",
    name: "Quantum Dot: 3-Dot Linear CZ Chain",
    qubits: 3,
    columns: 7,
    rotationFree: true,
    desc: "Nearest-neighbor silicon spin chain entangled via CZ gates (cluster state precursor)",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CZ", column: 2, qubits: [0, 1] },
      { gate: "CZ", column: 3, qubits: [1, 2] }
    ]
  },

  /* ==================== CLASSIC ALGORITHMS & QEC (NO ROTATIONS) ==================== */
  {
    id: "grover2",
    category: "algorithms",
    name: "Grover Search (|11⟩)",
    qubits: 2,
    columns: 10,
    rotationFree: true,
    desc: "Finds marked state |11⟩ with 100% probability in 1 iteration — exact worked example!",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CZ", column: 2, qubits: [0, 1] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] },
      { gate: "X", column: 5, qubits: [0] },
      { gate: "X", column: 5, qubits: [1] },
      { gate: "CZ", column: 6, qubits: [0, 1] },
      { gate: "X", column: 7, qubits: [0] },
      { gate: "X", column: 7, qubits: [1] },
      { gate: "H", column: 8, qubits: [0] },
      { gate: "H", column: 8, qubits: [1] }
    ]
  },
  {
    id: "grover2_10",
    category: "algorithms",
    name: "Grover Search (|10⟩)",
    qubits: 2,
    columns: 12,
    rotationFree: true,
    desc: "Finds marked state |10⟩ with 100% certainty in 1 iteration (no rotations)",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "X", column: 2, qubits: [1] },
      { gate: "CZ", column: 3, qubits: [0, 1] },
      { gate: "X", column: 4, qubits: [1] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "H", column: 6, qubits: [0] },
      { gate: "H", column: 6, qubits: [1] },
      { gate: "X", column: 7, qubits: [0] },
      { gate: "X", column: 7, qubits: [1] },
      { gate: "CZ", column: 8, qubits: [0, 1] },
      { gate: "X", column: 9, qubits: [0] },
      { gate: "X", column: 9, qubits: [1] },
      { gate: "H", column: 10, qubits: [0] },
      { gate: "H", column: 10, qubits: [1] }
    ]
  },
  {
    id: "grover3_111",
    category: "algorithms",
    name: "Grover Search (3q, |111⟩)",
    qubits: 3,
    columns: 10,
    rotationFree: true,
    desc: "3-qubit Grover using CCZ oracle — amplifies |111⟩ from 12.5% to 78.1% in 1 step!",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "CCZ", column: 2, qubits: [0, 1, 2] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "H", column: 4, qubits: [1] },
      { gate: "H", column: 4, qubits: [2] },
      { gate: "X", column: 5, qubits: [0] },
      { gate: "X", column: 5, qubits: [1] },
      { gate: "X", column: 5, qubits: [2] },
      { gate: "CCZ", column: 6, qubits: [0, 1, 2] },
      { gate: "X", column: 7, qubits: [0] },
      { gate: "X", column: 7, qubits: [1] },
      { gate: "X", column: 7, qubits: [2] },
      { gate: "H", column: 8, qubits: [0] },
      { gate: "H", column: 8, qubits: [1] },
      { gate: "H", column: 8, qubits: [2] }
    ]
  },
  {
    id: "bv101",
    category: "algorithms",
    name: "Bernstein-Vazirani (101)",
    qubits: 4,
    columns: 8,
    rotationFree: true,
    desc: "Recovers hidden bitstring s=101 in a single oracle query",
    ops: [
      { gate: "X", column: 0, qubits: [3] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "H", column: 1, qubits: [2] },
      { gate: "H", column: 1, qubits: [3] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [0, 3] },
      { gate: "CX", column: 4, qubits: [2, 3] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "H", column: 6, qubits: [0] },
      { gate: "H", column: 6, qubits: [1] },
      { gate: "H", column: 6, qubits: [2] }
    ]
  },
  {
    id: "dj_balanced",
    category: "algorithms",
    name: "Deutsch-Jozsa (Balanced)",
    qubits: 3,
    columns: 8,
    rotationFree: true,
    desc: "Non-zero output |11⟩ proves the oracle function is balanced in 1 query",
    ops: [
      { gate: "X", column: 0, qubits: [2] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "H", column: 1, qubits: [2] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [0, 2] },
      { gate: "CX", column: 4, qubits: [1, 2] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "H", column: 6, qubits: [0] },
      { gate: "H", column: 6, qubits: [1] }
    ]
  },
  {
    id: "dj_constant",
    category: "algorithms",
    name: "Deutsch-Jozsa (Constant)",
    qubits: 3,
    columns: 7,
    rotationFree: true,
    desc: "Output |00⟩ on query qubits proves the oracle is constant in 1 query",
    ops: [
      { gate: "X", column: 0, qubits: [2] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "H", column: 1, qubits: [2] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "I", column: 3, qubits: [2] },
      { gate: "BARRIER", column: 4, qubits: [0] },
      { gate: "H", column: 5, qubits: [0] },
      { gate: "H", column: 5, qubits: [1] }
    ]
  },
  {
    id: "qec_bitflip",
    category: "algorithms",
    name: "3-Qubit Bit-Flip QEC Code",
    qubits: 5,
    columns: 11,
    rotationFree: true,
    desc: "Encodes |1⟩ → |111⟩, injects error on q1, and detects syndrome (11) on ancillas q3,q4",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "CX", column: 2, qubits: [0, 2] },
      { gate: "BARRIER", column: 3, qubits: [0] },
      { gate: "X", column: 4, qubits: [1] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [0, 3] },
      { gate: "CX", column: 7, qubits: [1, 3] },
      { gate: "CX", column: 8, qubits: [1, 4] },
      { gate: "CX", column: 9, qubits: [2, 4] }
    ]
  },
  {
    id: "toffoli_demo",
    category: "algorithms",
    name: "Toffoli & C3X Logic",
    qubits: 4,
    columns: 6,
    rotationFree: true,
    desc: "Multi-controlled X cascade on entangled inputs (reversible AND gate)",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "CCX", column: 1, qubits: [0, 1, 2] },
      { gate: "C3X", column: 3, qubits: [0, 1, 2, 3] }
    ]
  },

  /* ==================== ADVANCED (WITH ROTATIONS / PHASE) ==================== */
  {
    id: "qft3",
    category: "advanced",
    name: "3-Qubit QFT",
    qubits: 3,
    columns: 10,
    rotationFree: false,
    desc: "Quantum Fourier Transform on 3 qubits (initialized to |101⟩)",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [2] },
      { gate: "BARRIER", column: 1, qubits: [0] },
      { gate: "H", column: 2, qubits: [0] },
      { gate: "CP", column: 3, qubits: [1, 0], params: { lambda: Math.PI / 2 } },
      { gate: "CP", column: 4, qubits: [2, 0], params: { lambda: Math.PI / 4 } },
      { gate: "H", column: 5, qubits: [1] },
      { gate: "CP", column: 6, qubits: [2, 1], params: { lambda: Math.PI / 2 } },
      { gate: "H", column: 7, qubits: [2] },
      { gate: "SWAP", column: 8, qubits: [0, 2] }
    ]
  },
  {
    id: "swap_test",
    category: "advanced",
    name: "Swap Test",
    qubits: 3,
    columns: 6,
    rotationFree: false,
    desc: "Measures overlap |⟨ψ|φ⟩|² between two single-qubit states using CSWAP",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "RY", column: 0, qubits: [1], params: { theta: Math.PI / 3 } },
      { gate: "RY", column: 0, qubits: [2], params: { theta: Math.PI / 3 } },
      { gate: "CSWAP", column: 1, qubits: [0, 1, 2] },
      { gate: "H", column: 2, qubits: [0] },
      { gate: "M", column: 3, qubits: [0] }
    ]
  },
  {
    id: "teleport",
    category: "advanced",
    name: "Quantum Teleportation (θ = π/3 + T)",
    qubits: 3,
    columns: 8,
    rotationFree: false,
    desc: "Prepares arbitrary superposition RY(π/3)·T|0⟩ on q0 and transfers state to q2",
    ops: [
      { gate: "RY", column: 0, qubits: [0], params: { theta: Math.PI / 3 } },
      { gate: "T", column: 1, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "CX", column: 1, qubits: [1, 2] },
      { gate: "BARRIER", column: 2, qubits: [0] },
      { gate: "CX", column: 3, qubits: [0, 1] },
      { gate: "H", column: 4, qubits: [0] },
      { gate: "BARRIER", column: 5, qubits: [0] },
      { gate: "CX", column: 6, qubits: [1, 2] },
      { gate: "CZ", column: 7, qubits: [0, 2] }
    ]
  },
  {
    id: "ising_qaoa",
    category: "advanced",
    name: "Ising / QAOA Layer",
    qubits: 4,
    columns: 7,
    rotationFree: false,
    desc: "Superposition + RZZ entanglers + RX mixer layer",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "H", column: 0, qubits: [3] },
      { gate: "RZZ", column: 1, qubits: [0, 1], params: { theta: Math.PI / 3 } },
      { gate: "RZZ", column: 2, qubits: [1, 2], params: { theta: Math.PI / 3 } },
      { gate: "RZZ", column: 3, qubits: [2, 3], params: { theta: Math.PI / 3 } },
      { gate: "RX", column: 4, qubits: [0], params: { theta: Math.PI / 4 } },
      { gate: "RX", column: 4, qubits: [1], params: { theta: Math.PI / 4 } },
      { gate: "RX", column: 4, qubits: [2], params: { theta: Math.PI / 4 } },
      { gate: "RX", column: 4, qubits: [3], params: { theta: Math.PI / 4 } }
    ]
  }
];
