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

const PRESET_CIRCUITS = [
  {
    id: "bell_phi_plus",
    name: "Bell State |Φ⁺⟩",
    qubits: 2,
    columns: 6,
    desc: "Maximally entangled pair (|00⟩ + |11⟩) / √2",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "CX", column: 1, qubits: [0, 1] },
      { gate: "M", column: 3, qubits: [0] },
      { gate: "M", column: 3, qubits: [1] }
    ]
  },
  {
    id: "bell_psi_minus",
    name: "Bell Singlet |Ψ⁻⟩",
    qubits: 2,
    columns: 6,
    desc: "Antisymmetric entangled singlet (|01⟩ − |10⟩) / √2",
    ops: [
      { gate: "X", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [0] },
      { gate: "CX", column: 2, qubits: [0, 1] }
    ]
  },
  {
    id: "ghz4",
    name: "4-Qubit GHZ State",
    qubits: 4,
    columns: 8,
    desc: "Multi-party entanglement (|0000⟩ + |1111⟩) / √2",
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
  {
    id: "superposition",
    name: "Uniform Superposition",
    qubits: 4,
    columns: 6,
    desc: "Equal amplitude across all 16 computational basis states",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "H", column: 0, qubits: [3] }
    ]
  },
  {
    id: "grover2",
    name: "Grover Search (|11⟩)",
    qubits: 2,
    columns: 10,
    desc: "Finds marked state |11⟩ with 100% probability in 1 iteration",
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
    id: "qft3",
    name: "3-Qubit QFT",
    qubits: 3,
    columns: 10,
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
    id: "bv101",
    name: "Bernstein-Vazirani (101)",
    qubits: 4,
    columns: 8,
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
    name: "Deutsch-Jozsa (Balanced)",
    qubits: 3,
    columns: 8,
    desc: "Distinguishes balanced vs constant oracle in one step",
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
    id: "phase_kickback",
    name: "Phase Kickback",
    qubits: 2,
    columns: 6,
    desc: "Demonstrates how target |−⟩ kicks phase onto the control qubit",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "X", column: 0, qubits: [1] },
      { gate: "H", column: 1, qubits: [1] },
      { gate: "CX", column: 2, qubits: [0, 1] },
      { gate: "H", column: 3, qubits: [0] },
      { gate: "H", column: 3, qubits: [1] }
    ]
  },
  {
    id: "swap_test",
    name: "Swap Test",
    qubits: 3,
    columns: 6,
    desc: "Measures overlap |⟨ψ|φ⟩|² between two single-qubit states",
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
    name: "Quantum Teleportation",
    qubits: 3,
    columns: 8,
    desc: "Prepares |+⟩ with phase on q0 and transfers state to q2",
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
    name: "Ising / QAOA Layer",
    qubits: 4,
    columns: 7,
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
  },
  {
    id: "toffoli_demo",
    name: "Toffoli & C3X Logic",
    qubits: 4,
    columns: 6,
    desc: "Multi-controlled X cascade on entangled inputs",
    ops: [
      { gate: "H", column: 0, qubits: [0] },
      { gate: "H", column: 0, qubits: [1] },
      { gate: "H", column: 0, qubits: [2] },
      { gate: "CCX", column: 1, qubits: [0, 1, 2] },
      { gate: "C3X", column: 3, qubits: [0, 1, 2, 3] }
    ]
  }
];
