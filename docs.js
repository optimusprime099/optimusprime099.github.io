/* Comprehensive Quantum Knowledge Base: Gate Docs, Preset Docs & Full Concept Guides */

const REF = {
  ibmGates: (g) => ({ label: `Qiskit API: ${g}`, url: `https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.library.${g}` }),
  ibmBasics: { label: "IBM Quantum: Bits, Gates & Circuits", url: "https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits" },
  ibmGrover: { label: "IBM Quantum: Grover's Algorithm", url: "https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/grovers-algorithm" },
  ibmQft: { label: "IBM Quantum: Quantum Fourier Transform", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm" },
  ibmBasicsInfo: { label: "IBM Quantum: Basics of Quantum Information", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information" },
  cirqGates: { label: "Google Cirq: Gates & Operations", url: "https://quantumai.google/cirq/build/gates" },
  qsharpLib: { label: "Microsoft Q#: Std.Intrinsic Reference", url: "https://learn.microsoft.com/en-us/qsharp/api/qsharp-lang/std.intrinsic/" },
  guppyDocs: { label: "Quantinuum Guppy: Getting Started", url: "https://docs.quantinuum.com/guppy/getting_started.html" },
  wikiTele: { label: "Wikipedia: Quantum Teleportation", url: "https://en.wikipedia.org/wiki/Quantum_teleportation" },
  wikiSDC: { label: "Wikipedia: Superdense Coding", url: "https://en.wikipedia.org/wiki/Superdense_coding" },
  wikiBB84: { label: "Wikipedia: BB84 QKD Protocol", url: "https://en.wikipedia.org/wiki/BB84" },
  wikiE91: { label: "Wikipedia: Quantum Key Distribution (E91)", url: "https://en.wikipedia.org/wiki/Quantum_key_distribution#E91_protocol:_Artur_Ekert_(1991)" },
  wikiB92: { label: "Wikipedia: B92 Protocol", url: "https://en.wikipedia.org/wiki/Quantum_key_distribution#B92_protocol:_Charles_Bennett_(1992)" },
  wikiQdot: { label: "Wikipedia: Spin Qubit Quantum Computer", url: "https://en.wikipedia.org/wiki/Loss%E2%80%93DiVincenzo_quantum_computer" },
  wikiBell: { label: "Wikipedia: Bell State", url: "https://en.wikipedia.org/wiki/Bell_state" },
  wikiGHZ: { label: "Wikipedia: GHZ State", url: "https://en.wikipedia.org/wiki/Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state" },
  wikiSwap: { label: "Wikipedia: Quantum Swap Test", url: "https://en.wikipedia.org/wiki/Swap_test" },
  wikiQEC: { label: "Wikipedia: Quantum Error Correction", url: "https://en.wikipedia.org/wiki/Quantum_error_correction" },
  wikiShor: { label: "Mentationary: Shor's Algorithm Visually", url: "https://www.youtube.com/watch?v=XdhUYaA6R8Q" },
  nptelLatt1: { label: "NPTEL IITM: Lattices & LWE (Part 2)", url: "https://www.youtube.com/watch?v=wwYJXT7t3Kc" },
  nptelLatt2: { label: "NPTEL IITM: PKE from LWE (Part 1)", url: "https://www.youtube.com/watch?v=QwN_IbD3L74" },
  arxivMinima: { label: "arXiv: Successive Minima & Applications", url: "https://arxiv.org/abs/1805.05432" },
  mathworld: { label: "Wolfram MathWorld: Successive Minima", url: "https://mathworld.wolfram.com/SuccessiveMinima.html" },
  nistPqc: { label: "NIST Post-Quantum Cryptography (FIPS 203/204)", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
  qiskitGroverOp: { label: "Qiskit API: GroverOperator", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.library.grover_operator" },
  wikiBV: { label: "Wikipedia: Bernstein–Vazirani Algorithm", url: "https://en.wikipedia.org/wiki/Bernstein%E2%80%93Vazirani_algorithm" },
  wikiDJ: { label: "Wikipedia: Deutsch–Jozsa Algorithm", url: "https://en.wikipedia.org/wiki/Deutsch%E2%80%93Jozsa_algorithm" },
  wikiEntSwap: { label: "Wikipedia: Entanglement Swapping", url: "https://en.wikipedia.org/wiki/Quantum_teleportation#Entanglement_swapping" },
  wikiSSwap: { label: "Wikipedia: Quantum Logic Gate (√SWAP)", url: "https://en.wikipedia.org/wiki/Quantum_logic_gate#Square_root_of_SWAP_gate" },
  wikiPSB: { label: "Wikipedia: Pauli Spin Blockade / Spin Qubits", url: "https://en.wikipedia.org/wiki/Spin_qubit" },
  wikiQaoa: { label: "IBM Quantum: QAOA Overview", url: "https://quantum.cloud.ibm.com/learning/en/courses/variational-algorithm-design/instances-and-extensions" }
};

/* ==================== 1. GATE DOCUMENTATION (ALL 49 GATES) ==================== */
const GATE_DOCS = {
  I: {
    plain: "The do-nothing wire gate. It preserves both the amplitude and the phase of a qubit exactly as they are.",
    basis: ["|0⟩ → |0⟩", "|1⟩ → |1⟩"],
    identities: ["I = X² = Y² = Z² = H²", "U · U† = I (every unitary gate reversed gives I)"],
    hardware: "Implemented as an idle delay window (used for timing alignment, dynamical decoupling spacing, or benchmarking T₁/T₂ decay).",
    uses: ["Circuit timing alignment", "Placeholder in Superdense Coding (msg = 00)", "Constant oracle in Deutsch-Jozsa"],
    links: [REF.ibmGates("IGate"), REF.cirqGates, REF.qsharpLib]
  },
  H: {
    plain: "The single most important gate in quantum computing. It takes a definite bit (|0⟩ or |1⟩) and puts it into an exact 50/50 superposition (|+⟩ or |−⟩). Applying H a second time reverses itself and triggers interference!",
    basis: ["H|0⟩ = (|0⟩ + |1⟩)/√2 = |+⟩", "H|1⟩ = (|0⟩ − |1⟩)/√2 = |−⟩", "H|+⟩ = |0⟩", "H|−⟩ = |1⟩"],
    identities: ["H² = I (self-inverse)", "H·X·H = Z", "H·Z·H = X", "H = (X + Z)/√2"],
    hardware: "Superconducting: π/2 Y-pulse + Z virtual phase. Photonic: 50:50 beam splitter or half-wave plate at 22.5°. Trapped ion: resonant π/2 laser pulse.",
    uses: ["Creating equal superpositions", "Switching between Z-basis {|0⟩,|1⟩} and X-basis {|+⟩,|−⟩}", "Interference readout in Grover, BV, DJ, Teleportation, BB84"],
    links: [REF.ibmGates("HGate"), REF.ibmBasics, REF.cirqGates, REF.qsharpLib]
  },
  X: {
    plain: "The quantum NOT (bit-flip) gate. It swaps the amplitudes of |0⟩ and |1⟩. On the Bloch sphere it rotates 180° around the X-axis.",
    basis: ["X|0⟩ = |1⟩", "X|1⟩ = |0⟩", "X|+⟩ = |+⟩", "X|−⟩ = −|−⟩"],
    identities: ["X² = I", "X = H·Z·H", "X·Z = −Z·X (anticommute)"],
    hardware: "Microwave π-pulse on superconducting transmons (~20–40 ns), resonant optical/Raman π-pulse on ions, half-wave plate at 45° on photons, ESR π-pulse on quantum dots.",
    uses: ["Preparing initial state |1⟩", "Encoding bit-flips in QEC, BB84, Superdense Coding", "Bob's X correction in Quantum Teleportation"],
    links: [REF.ibmGates("XGate"), REF.ibmBasics, REF.cirqGates, REF.qsharpLib]
  },
  Y: {
    plain: "Combines a bit-flip (X) AND a phase-flip (Z) into a single 180° rotation around the Y-axis, adding imaginary factors ±i.",
    basis: ["Y|0⟩ = i|1⟩", "Y|1⟩ = −i|0⟩"],
    identities: ["Y² = I", "Y = i·X·Z", "Y·X = −X·Y"],
    hardware: "Microwave π-pulse shifted 90° out of phase relative to the X-pulse (same duration as X).",
    uses: ["Pauli error tracking & syndrome modeling", "Superdense Coding (iY ≡ ZX up to global phase)", "Dynamical decoupling (XY-4 sequence)"],
    links: [REF.ibmGates("YGate"), REF.cirqGates, REF.qsharpLib]
  },
  Z: {
    plain: "The phase-flip gate. It leaves |0⟩ untouched and flips the sign of |1⟩ by 180° (multiplying by −1). Immediate Z-basis probabilities do NOT change — its effect appears when combined with Hadamard interference!",
    basis: ["Z|0⟩ = |0⟩", "Z|1⟩ = −|1⟩", "Z|+⟩ = |−⟩", "Z|−⟩ = |+⟩"],
    identities: ["Z² = I", "Z = S² = T⁴", "Z = H·X·H"],
    hardware: "In superconducting systems, Z is a 'virtual gate' implemented with zero duration and zero error simply by shifting the software phase frame of subsequent microwave pulses!",
    uses: ["Phase marking in Grover's oracle", "Turning |+⟩ into |−⟩ for interference", "Bob's Z phase correction in Quantum Teleportation"],
    links: [REF.ibmGates("ZGate"), REF.ibmBasics, REF.cirqGates, REF.qsharpLib]
  },
  S: {
    plain: "Quarter-turn phase gate (90° or +π/2 around Z). Leaves |0⟩ alone and multiplies |1⟩ by i. Applying S twice equals Z.",
    basis: ["S|0⟩ = |0⟩", "S|1⟩ = i|1⟩", "S|+⟩ = |i⟩ = (|0⟩ + i|1⟩)/√2"],
    identities: ["S² = Z", "S⁴ = I", "S = T²", "S·S† = I"],
    hardware: "Zero-duration virtual Z-rotation by +π/2 on superconducting qubits; quarter-wave plate for photons.",
    uses: ["Clifford circuit synthesis", "Switching between X-basis and Y-basis (H then S)", "Constructing iSWAP without rotation gates"],
    links: [REF.ibmGates("SGate"), REF.cirqGates, REF.qsharpLib]
  },
  SDG: {
    plain: "The exact inverse of S (S-dagger): rotates phase by −90° (−π/2) around Z, multiplying |1⟩ by −i.",
    basis: ["S†|0⟩ = |0⟩", "S†|1⟩ = −i|1⟩"],
    identities: ["S·S† = I", "(S†)² = Z", "S† = Z·S"],
    hardware: "Zero-duration virtual Z-rotation by −π/2 on superconducting processors.",
    uses: ["Y-basis measurement (S† then H before M)", "Uncomputing S gates", "iSWAP† decomposition"],
    links: [REF.ibmGates("SdgGate"), REF.cirqGates, REF.qsharpLib]
  },
  SX: {
    plain: "The square root of NOT (√X). Applying √X twice produces an exact X (bit-flip) gate! A single √X puts |0⟩ into an equal 50/50 superposition (like H, with an imaginary phase).",
    basis: ["√X|0⟩ = ((1+i)|0⟩ + (1−i)|1⟩)/2", "√X·√X = X"],
    identities: ["SX² = X", "SX = H·S·H", "SX = RX(π/2) up to global phase e^(iπ/4)"],
    hardware: "The native single-qubit physical microwave pulse on IBM Heron/Eagle superconducting processors! Every arbitrary single-qubit gate is compiled into {RZ, √X, RZ}.",
    uses: ["Native hardware compilation (with virtual RZ)", "Constructing √SWAP", "Creating superpositions in hardware pulse circuits"],
    links: [REF.ibmGates("SXGate"), REF.cirqGates]
  },
  SXDG: {
    plain: "The inverse square root of X (√X†). Undoes a single √X gate.",
    basis: ["√X†·√X = I", "(√X†)² = X"],
    identities: ["SX† = H·S†·H", "SX† = RX(−π/2) up to global phase"],
    hardware: "Implemented as a negative-amplitude or 180°-shifted X/2 pulse on superconducting chips.",
    uses: ["Inverse native pulse sequences", "Circuit uncomputation"],
    links: [REF.ibmGates("SXdgGate"), REF.cirqGates]
  },
  SY: {
    plain: "The square root of Pauli-Y (√Y). Applying it twice gives Y. Maps |0⟩ to |+⟩ and |1⟩ to |−⟩ (up to global phase).",
    basis: ["√Y|0⟩ ∝ |+⟩", "√Y|1⟩ ∝ |−⟩", "√Y² = Y"],
    identities: ["SY = RY(π/2) up to global phase", "SY² = Y"],
    hardware: "Native single-qubit pulse on Google Sycamore/Willow superconducting processors (PhasedXZ family).",
    uses: ["Google Sycamore/Willow native circuits", "Fast basis preparation without extra Z gates"],
    links: [REF.cirqGates]
  },
  T: {
    plain: "Eighth-turn phase gate (+45° or +π/4 around Z). Leaves |0⟩ unchanged and multiplies |1⟩ by e^(iπ/4) = (1+i)/√2. Together with {H, S, CNOT}, T unlocks UNIVERSAL quantum computation!",
    basis: ["T|0⟩ = |0⟩", "T|1⟩ = e^(iπ/4)|1⟩"],
    identities: ["T² = S", "T⁴ = Z", "T⁸ = I"],
    hardware: "Easy as a virtual phase on NISQ devices, but the most expensive gate in fault-tolerant error correction (requires 'magic state distillation'!). That's why circuits track T-count.",
    uses: ["Universal fault-tolerant computing {H, T, CNOT}", "Toffoli (CCX) decomposition uses 7 T gates", "Fine-grained phase tuning"],
    links: [REF.ibmGates("TGate"), REF.cirqGates, REF.qsharpLib]
  },
  TDG: {
    plain: "Inverse T gate (−45° or −π/4 phase shift around Z).",
    basis: ["T†|0⟩ = |0⟩", "T†|1⟩ = e^(−iπ/4)|1⟩"],
    identities: ["T·T† = I", "(T†)² = S†"],
    hardware: "Virtual Z-rotation on NISQ chips; magic state resource in fault-tolerant QEC.",
    uses: ["Inverse Toffoli/QFT decompositions", "Fine phase cancellation"],
    links: [REF.ibmGates("TdgGate"), REF.cirqGates, REF.qsharpLib]
  },
  RX: {
    plain: "Continuous rotation by angle θ radians around the Bloch sphere X-axis. Tip: θ = π gives X; θ = π/2 gives √X (50/50 split); θ = 0 gives I.",
    basis: ["RX(θ)|0⟩ = cos(θ/2)|0⟩ − i·sin(θ/2)|1⟩", "P(|1⟩) = sin²(θ/2)"],
    identities: ["RX(π) = −iX", "RX(π/2) = e^(−iπ/4)·√X", "RX(2π) = −I"],
    hardware: "Microwave drive pulse whose duration/amplitude sets θ.",
    uses: ["Variational circuits (QAOA mixer layer, VQE)", "Continuous state preparation", "Analog quantum simulation"],
    links: [REF.ibmGates("RXGate"), REF.cirqGates, REF.qsharpLib]
  },
  RY: {
    plain: "Continuous rotation by angle θ around the Bloch Y-axis — keeps amplitudes purely REAL (no imaginary i)! Great for adjusting probability P(|1⟩) = sin²(θ/2) cleanly.",
    basis: ["RY(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩", "P(|0⟩) = cos²(θ/2), P(|1⟩) = sin²(θ/2)"],
    identities: ["RY(π) = −iY", "RY(π/2)|0⟩ = |+⟩", "RY(−π/2)|0⟩ = |−⟩"],
    hardware: "Phase-shifted microwave/laser pulse producing real amplitude mixing.",
    uses: ["Amplitude encoding for QML", "Biased state preparation (e.g. 75% |0⟩ / 25% |1⟩ at θ=π/3)", "Quantum Chemistry VQE ansätze"],
    links: [REF.ibmGates("RYGate"), REF.cirqGates, REF.qsharpLib]
  },
  RZ: {
    plain: "Continuous phase rotation by angle θ around the Bloch Z-axis (changes 'longitude' without moving north/south probability).",
    basis: ["RZ(θ)|0⟩ = e^(−iθ/2)|0⟩", "RZ(θ)|1⟩ = e^(+iθ/2)|1⟩"],
    identities: ["RZ(π) = −iZ", "RZ(π/2) = e^(−iπ/4)·S", "RZ(π/4) = e^(−iπ/8)·T"],
    hardware: "Virtual zero-error software frame update on superconducting hardware.",
    uses: ["Phase control for interference", "Native decomposition {RZ, √X, RZ}", "QAOA cost terms"],
    links: [REF.ibmGates("RZGate"), REF.cirqGates, REF.qsharpLib]
  },
  P: {
    plain: "Applies relative phase e^(iλ) to |1⟩ while keeping |0⟩ fixed at 1. Identical to RZ(λ) up to an unobservable global phase.",
    basis: ["P(λ)|0⟩ = |0⟩", "P(λ)|1⟩ = e^(iλ)|1⟩"],
    identities: ["P(π) = Z", "P(π/2) = S", "P(π/4) = T", "P(λ) = U1(λ)"],
    hardware: "Virtual Z-rotation on superconducting hardware.",
    uses: ["Quantum Phase Estimation", "Controlled-Phase (CP) in QFT"],
    links: [REF.ibmGates("PhaseGate"), REF.cirqGates, REF.qsharpLib]
  },
  U1: {
    plain: "Legacy IBM name for the single-parameter phase gate P(λ).",
    basis: ["U1(λ)|0⟩ = |0⟩", "U1(λ)|1⟩ = e^(iλ)|1⟩"],
    identities: ["U1(λ) = P(λ)", "U1(π) = Z", "U1(π/2) = S"],
    hardware: "Virtual phase update.",
    uses: ["Compatibility with older OpenQASM 2.0 / Qiskit code"],
    links: [REF.ibmGates("U1Gate")]
  },
  U2: {
    plain: "Creates an equal 50/50 superposition with custom phase angles φ and λ. Equivalent to U3(π/2, φ, λ).",
    basis: ["U2(0, π) = H", "U2(φ, λ) = RZ(φ)·RY(π/2)·RZ(λ)"],
    identities: ["U2(0, π) = H", "U2(−π/2, π/2) = √X"],
    hardware: "Single π/2 physical pulse plus two virtual Z-rotations.",
    uses: ["OpenQASM 2.0 compatibility", "Superposition with arbitrary phase"],
    links: [REF.ibmGates("U2Gate")]
  },
  U3: {
    plain: "The most general single-qubit gate possible (U(θ,φ,λ)). Any 2×2 unitary matrix can be written as U(θ,φ,λ) up to a global phase!",
    basis: ["U(θ,φ,λ)|0⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩"],
    identities: ["U(θ,φ,λ) = RZ(φ)·RY(θ)·RZ(λ) (up to global phase)", "U(π, 0, π) = X", "U(π/2, 0, π) = H"],
    hardware: "Compiled to RZ(λ)·√X·RZ(θ+π)·√X·RZ(φ+π) (only 2 physical pulses!).",
    uses: ["Arbitrary single-qubit unitary synthesis", "Exact state preparation"],
    links: [REF.ibmGates("UGate"), REF.cirqGates]
  },
  CX: {
    plain: "The iconic Controlled-NOT (CNOT) entangling gate! If control qubit is |1⟩, it flips the target qubit (X). If control is |0⟩, target stays untouched.",
    basis: ["CX|00⟩ = |00⟩", "CX|01⟩ = |01⟩", "CX|10⟩ = |11⟩", "CX|11⟩ = |10⟩"],
    identities: ["CX² = I", "CX(a,b)·CX(b,a)·CX(a,b) = SWAP", "H(target)·CX·H(target) = CZ", "CX(|+⟩|0⟩) = |Φ⁺⟩ (Bell state!)"],
    hardware: "Superconducting: cross-resonance or tunable coupler CZ + H. Ion trap: Mølmer–Sørensen + 1Q rotations. Error rate typically 0.1%–1%.",
    uses: ["Creating entanglement (Bell & GHZ states)", "SWAP decomposition (3 CNOTs)", "Teleportation, Superdense Coding, QEC syndromes"],
    links: [REF.ibmGates("CXGate"), REF.ibmBasics, REF.cirqGates, REF.qsharpLib]
  },
  CY: {
    plain: "Applies Pauli-Y to the target qubit when the control qubit is |1⟩.",
    basis: ["CY|00⟩ = |00⟩", "CY|01⟩ = |01⟩", "CY|10⟩ = i|11⟩", "CY|11⟩ = −i|10⟩"],
    identities: ["CY = S(t)·CX·S†(t)"],
    hardware: "1 CNOT + two virtual S/S† gates.",
    uses: ["Pauli-Y controlled error propagation", "Fermionic/chemistry circuit synthesis"],
    links: [REF.ibmGates("CYGate"), REF.cirqGates, REF.qsharpLib]
  },
  CZ: {
    plain: "Controlled-Z: flips the sign (phase by 180°) ONLY when BOTH qubits are |11⟩. Completely symmetric — control and target are interchangeable!",
    basis: ["CZ|00⟩ = |00⟩", "CZ|01⟩ = |01⟩", "CZ|10⟩ = |10⟩", "CZ|11⟩ = −|11⟩"],
    identities: ["CZ² = I", "CZ = H(t)·CX·H(t)", "Symmetric: CZ(a,b) = CZ(b,a)"],
    hardware: "Native two-qubit gate on Google Willow/Sycamore, neutral atoms (Rydberg blockade), and silicon quantum dots!",
    uses: ["2-qubit Grover oracle marking |11⟩", "Cluster/graph states (quantum dot chains)", "Bob's phase correction in Teleportation"],
    links: [REF.ibmGates("CZGate"), REF.cirqGates, REF.qsharpLib]
  },
  CH: {
    plain: "Applies Hadamard to target qubit only when control qubit is |1⟩.",
    basis: ["CH|0,ψ⟩ = |0,ψ⟩", "CH|1,0⟩ = |1,+⟩", "CH|1,1⟩ = |1,−⟩"],
    identities: ["CH² = I", "Decomposes into 1 CNOT + RY(±π/4)"],
    hardware: "Compiled to 1–2 CNOTs plus single-qubit rotations.",
    uses: ["Superposition conditioning", "W-state & state preparation circuits"],
    links: [REF.ibmGates("CHGate"), REF.cirqGates]
  },
  CS: {
    plain: "Applies phase +i (90°) strictly to the |11⟩ basis state. Symmetric between both qubits.",
    basis: ["CS|11⟩ = i|11⟩", "Other basis states unchanged"],
    identities: ["CS² = CZ", "CS = CP(π/2)"],
    hardware: "Decomposes into 2 CNOTs + T/T† phase gates.",
    uses: ["2-qubit QFT building block", "Clifford+T synthesis"],
    links: [REF.ibmGates("CSGate"), REF.cirqGates]
  },
  CSDG: {
    plain: "Inverse Controlled-S: applies phase −i (−90°) to |11⟩.",
    basis: ["CS†|11⟩ = −i|11⟩", "Other states unchanged"],
    identities: ["CS·CS† = I", "CS† = CP(−π/2)"],
    hardware: "2 CNOTs + T/T† gates.",
    uses: ["Inverse QFT circuits"],
    links: [REF.ibmGates("CSdgGate"), REF.cirqGates]
  },
  CT: {
    plain: "Applies phase e^(iπ/4) (+45°) strictly to |11⟩.",
    basis: ["CT|11⟩ = e^(iπ/4)|11⟩"],
    identities: ["CT² = CS", "CT⁴ = CZ", "CT = CP(π/4)"],
    hardware: "2 CNOTs + T/T† gates.",
    uses: ["3-qubit QFT phase kick", "Quantum Phase Estimation"],
    links: [REF.ibmGates("CPhaseGate"), REF.cirqGates]
  },
  CSX: {
    plain: "Applies √X to target qubit only when control is |1⟩. Key building block of exact √SWAP!",
    basis: ["CSX|0,ψ⟩ = |0,ψ⟩", "CSX|1,ψ⟩ = |1, √X ψ⟩"],
    identities: ["CSX² = CX", "CX(b,a)·CSX(a,b)·CX(b,a) = √SWAP"],
    hardware: "Compiled to 2 CNOTs + S/H gates.",
    uses: ["Exact √SWAP decomposition", "Controlled pulse sequences"],
    links: [REF.ibmGates("CSXGate")]
  },
  CRX: {
    plain: "Applies continuous X-rotation RX(θ) to target qubit when control is |1⟩.",
    basis: ["CRX(θ)|0,ψ⟩ = |0,ψ⟩", "CRX(θ)|1,ψ⟩ = |1, RX(θ)ψ⟩"],
    identities: ["CRX(π) = −i·CY/CX phase variant", "Decomposes using 2 CNOTs"],
    hardware: "2 CNOTs + RY/RZ rotations.",
    uses: ["Controlled Hamiltonian evolution", "Quantum neural networks"],
    links: [REF.ibmGates("CRXGate"), REF.cirqGates]
  },
  CRY: {
    plain: "Applies continuous Y-rotation RY(θ) to target qubit when control is |1⟩ — keeps amplitudes real.",
    basis: ["CRY(θ)|0,ψ⟩ = |0,ψ⟩", "CRY(θ)|1,0⟩ = |1⟩(cos(θ/2)|0⟩ + sin(θ/2)|1⟩)"],
    identities: ["Decomposes into RY(θ/2) · CX · RY(−θ/2) · CX"],
    hardware: "2 CNOTs + RY gates.",
    uses: ["Amplitude amplification", "Exact W-state & Dicke state prep"],
    links: [REF.ibmGates("CRYGate"), REF.cirqGates]
  },
  CRZ: {
    plain: "Applies continuous Z-rotation RZ(θ) to target qubit when control is |1⟩.",
    basis: ["CRZ(θ)|10⟩ = e^(−iθ/2)|10⟩", "CRZ(θ)|11⟩ = e^(+iθ/2)|11⟩"],
    identities: ["Decomposes into RZ(θ/2)·CX·RZ(−θ/2)·CX"],
    hardware: "2 CNOTs + virtual RZ gates.",
    uses: ["Phase estimation", "QAOA / Chemistry ansätze"],
    links: [REF.ibmGates("CRZGate"), REF.cirqGates]
  },
  CP: {
    plain: "Controlled-Phase CP(λ): adds phase e^(iλ) strictly to |11⟩. Unlike CRZ, leaves |10⟩ untouched. The backbone of the Quantum Fourier Transform (QFT)!",
    basis: ["CP(λ)|11⟩ = e^(iλ)|11⟩", "|00⟩, |01⟩, |10⟩ unchanged"],
    identities: ["CP(π) = CZ", "CP(π/2) = CS", "CP(π/4) = CT"],
    hardware: "2 CNOTs + 3 virtual RZ gates.",
    uses: ["Quantum Fourier Transform (QFT)", "Shor's Algorithm period finding", "Quantum Phase Estimation (QPE)"],
    links: [REF.ibmGates("CPhaseGate"), REF.cirqGates]
  },
  CU: {
    plain: "General Controlled-Unitary: applies any single-qubit gate U(θ,φ,λ) to the target when control is |1⟩.",
    basis: ["CU|0,ψ⟩ = |0,ψ⟩", "CU|1,ψ⟩ = |1, Uψ⟩"],
    identities: ["Generalizes CX, CY, CZ, CH, CS, CT, CRX, CRY, CRZ, CP"],
    hardware: "Decomposes into at most 2 CNOTs + single-qubit rotations.",
    uses: ["Quantum Phase Estimation controlled-U^(2^k)", "Theoretical algorithm design"],
    links: [REF.ibmGates("CUGate"), REF.cirqGates]
  },
  SWAP: {
    plain: "Exchanges the quantum states of two qubits completely — moving qubit 0's state into qubit 1 and vice versa.",
    basis: ["SWAP|00⟩ = |00⟩", "SWAP|01⟩ = |10⟩", "SWAP|10⟩ = |01⟩", "SWAP|11⟩ = |11⟩"],
    identities: ["SWAP² = I", "SWAP = CX(0,1)·CX(1,0)·CX(0,1)", "SWAP = √SWAP · √SWAP"],
    hardware: "Costs 3 CNOTs on superconducting chips (major routing overhead!). Native in silicon quantum dots via full exchange pulse J(t)!",
    uses: ["Routing qubits across sparse chip layouts", "Reversing bit order in QFT", "Quantum dot spin shuttling"],
    links: [REF.ibmGates("SwapGate"), REF.cirqGates, REF.qsharpLib]
  },
  SSWAP: {
    plain: "Square root of SWAP (√SWAP). Apply it once to entangle two qubits; apply it twice to get a full SWAP! This is the NATIVE entangling gate of silicon spin / quantum dot qubits!",
    basis: ["√SWAP|10⟩ = ((1+i)|10⟩ + (1−i)|01⟩)/2", "√SWAP·√SWAP = SWAP"],
    identities: ["(√SWAP)² = SWAP", "√SWAP = CX(1,0)·CSX(0,1)·CX(1,0)"],
    hardware: "Native single exchange-interaction pulse J(t) between two adjacent electron spins in semiconductor quantum dots (Loss–DiVincenzo architecture).",
    uses: ["Native quantum dot entangling gate", "Universal 2Q gate (with 1Q gates)", "Spin-exchange quantum simulation"],
    links: [REF.wikiSSwap, REF.wikiQdot, REF.cirqGates]
  },
  ISWAP: {
    plain: "Swaps |01⟩ and |10⟩ while multiplying both by i. Generates maximal entanglement directly in one native pulse on many superconducting chips.",
    basis: ["iSWAP|00⟩ = |00⟩", "iSWAP|01⟩ = i|10⟩", "iSWAP|10⟩ = i|01⟩", "iSWAP|11⟩ = |11⟩"],
    identities: ["iSWAP = RXX(−π/2)·RYY(−π/2)", "iSWAP = S(a)S(b)H(a)CX(a,b)CX(b,a)H(b)"],
    hardware: "Native 2-qubit gate on Google Sycamore, Rigetti, and capacitive-coupled superconducting chips.",
    uses: ["Fermionic simulation (preserves excitation number!)", "Low-depth entangling layers", "Sycamore/Rigetti native compilation"],
    links: [REF.ibmGates("iSwapGate"), REF.cirqGates]
  },
  ISWAPDG: {
    plain: "Inverse iSWAP gate: swaps |01⟩ and |10⟩ with phase −i.",
    basis: ["iSWAP†|01⟩ = −i|10⟩", "iSWAP†|10⟩ = −i|01⟩"],
    identities: ["iSWAP·iSWAP† = I"],
    hardware: "Same coupling mechanism as iSWAP with inverted phase.",
    uses: ["Uncomputing iSWAP entanglers"],
    links: [REF.ibmGates("iSwapGate"), REF.cirqGates]
  },
  DCX: {
    plain: "Double-CNOT: executes CX(q0,q1) followed immediately by CX(q1,q0). Uses only 2 CNOTs instead of 3 and is locally equivalent to iSWAP.",
    basis: ["DCX|00⟩ = |00⟩", "DCX|01⟩ = |11⟩", "DCX|10⟩ = |01⟩", "DCX|11⟩ = |10⟩"],
    identities: ["DCX = CX(a,b)·CX(b,a)", "DCX³ = I"],
    hardware: "Useful routing/entangling shortcut where full SWAP (3 CNOTs) is too expensive.",
    uses: ["Low-depth entanglement", "Reversing qubit parity"],
    links: [REF.ibmGates("DCXGate")]
  },
  ECR: {
    plain: "Echoed Cross-Resonance gate: the native two-qubit entangling gate on IBM Eagle (127q) and Heron processors! Echo pulses cancel unwanted residual ZZ/IX noise.",
    basis: ["ECR = (ZX − IX)/√2 = RZX(π/4)·(X⊗I)·RZX(−π/4)"],
    identities: ["ECR² = I (self-inverse!)", "1 CNOT = 1 ECR + 1Q gates"],
    hardware: "IBM Eagle/Heron superconducting native 2Q pulse gate.",
    uses: ["IBM Quantum native transpilation", "Low-error superconducting entanglement"],
    links: [REF.ibmGates("ECRGate")]
  },
  RXX: {
    plain: "Ising XX(θ) interaction: exp(−i θ/2 X⊗X). At θ = π/2, acts as a maximally entangling Mølmer–Sørensen gate!",
    basis: ["RXX(θ)|00⟩ = cos(θ/2)|00⟩ − i·sin(θ/2)|11⟩"],
    identities: ["RXX(θ) = H⊗H · RZZ(θ) · H⊗H", "Mølmer–Sørensen gate = RXX(π/2)"],
    hardware: "Native 2-qubit gate on IonQ and Quantinuum trapped-ion quantum computers!",
    uses: ["Trapped-ion native circuits", "Transverse-field Ising model simulation", "QAOA"],
    links: [REF.ibmGates("RXXGate"), REF.cirqGates, REF.qsharpLib]
  },
  RYY: {
    plain: "Ising YY(θ) interaction: exp(−i θ/2 Y⊗Y).",
    basis: ["RYY(θ)|00⟩ = cos(θ/2)|00⟩ + i·sin(θ/2)|11⟩"],
    identities: ["RYY(−π/2)·RXX(−π/2) = iSWAP"],
    hardware: "Native multi-qubit interaction in trapped ions and optical lattices.",
    uses: ["Spin-chain & Heisenberg model simulation", "XY mixers in QAOA"],
    links: [REF.ibmGates("RYYGate"), REF.cirqGates, REF.qsharpLib]
  },
  RZZ: {
    plain: "Ising ZZ(θ) interaction: exp(−i θ/2 Z⊗Z). Adds phase −θ/2 to matching bits (|00⟩,|11⟩) and +θ/2 to opposite bits (|01⟩,|10⟩).",
    basis: ["RZZ(θ)|00⟩ = e^(−iθ/2)|00⟩", "RZZ(θ)|01⟩ = e^(+iθ/2)|01⟩", "RZZ(θ)|10⟩ = e^(+iθ/2)|10⟩", "RZZ(θ)|11⟩ = e^(−iθ/2)|11⟩"],
    identities: ["RZZ(θ) = CX · RZ(θ) on target · CX"],
    hardware: "Native on IBM Heron (fractional ZZ) and Google Willow processors.",
    uses: ["QAOA MaxCut cost layers", "Spin-glass & chemistry Hamiltonians"],
    links: [REF.ibmGates("RZZGate"), REF.cirqGates, REF.qsharpLib]
  },
  RZX: {
    plain: "Cross-Resonance interaction: exp(−i θ/2 Z⊗X). Applies RX(θ) on target if control=|0⟩ and RX(−θ) if control=|1⟩.",
    basis: ["RZX(θ) = H(target)·RZZ(θ)·H(target)"],
    identities: ["ECR = RZX(π/4)·X(ctrl)·RZX(−π/4)"],
    hardware: "Physical interaction generated when driving a superconducting transmon at its neighbor's frequency.",
    uses: ["Building IBM ECR / CNOT pulse schedules", "Qiskit Pulse optimization"],
    links: [REF.ibmGates("RZXGate")]
  },
  CCX: {
    plain: "Toffoli (CCNOT) gate: flips target qubit ONLY when BOTH control qubits are |1⟩. It is the quantum equivalent of a reversible classical AND gate — universal for ALL classical computation!",
    basis: ["CCX|110⟩ = |111⟩", "CCX|111⟩ = |110⟩", "All other 6 basis states unchanged"],
    identities: ["CCX² = I", "Exact decomposition requires 6 CNOTs + 7 T/T† gates", "H(t)·CCX·H(t) = CCZ"],
    hardware: "Expensive on 2Q-only chips (6 CNOTs); native on neutral-atom Rydberg processors.",
    uses: ["Quantum arithmetic (adders, Shor modular mult.)", "Reversible classical logic", "Grover oracles & QEC bit-flip recovery"],
    links: [REF.ibmGates("CCXGate"), REF.cirqGates, REF.qsharpLib]
  },
  CCZ: {
    plain: "Controlled-Controlled-Z: flips the phase sign by 180° strictly on the |111⟩ basis state! Completely symmetric across all 3 qubits.",
    basis: ["CCZ|111⟩ = −|111⟩", "Other 7 states unchanged"],
    identities: ["CCZ = H(t)·CCX·H(t)", "Symmetric across q0, q1, q2"],
    hardware: "Native 3-qubit gate on neutral atoms (Rydberg blockade) and superconducting tunable couplers.",
    uses: ["3-qubit Grover oracle marking |111⟩", "Hypergraph cluster states"],
    links: [REF.ibmGates("CCZGate"), REF.cirqGates]
  },
  CSWAP: {
    plain: "Fredkin (Controlled-SWAP) gate: swaps qubits 1 and 2 ONLY if control qubit 0 is |1⟩! Conserves the total number of |1⟩s (Hamming weight).",
    basis: ["CSWAP|101⟩ = |110⟩", "CSWAP|110⟩ = |101⟩", "Other 6 basis states unchanged"],
    identities: ["CSWAP² = I", "CSWAP = CX(2,1)·CCX(0,1,2)·CX(2,1)"],
    hardware: "Compiled to ~7–8 CNOTs on 2Q superconducting hardware.",
    uses: ["Quantum Swap Test (measures state overlap |⟨ψ|φ⟩|²)", "Quantum fingerprinting & QML kernels"],
    links: [REF.ibmGates("CSwapGate"), REF.cirqGates]
  },
  C3X: {
    plain: "3-Control NOT (Multi-Controlled X / MCX): flips target qubit 3 ONLY when q0=q1=q2=1.",
    basis: ["C3X|1110⟩ = |1111⟩", "C3X|1111⟩ = |1110⟩", "All other 14 basis states unchanged"],
    identities: ["Requires ~14 T gates (or ancilla ladder for linear depth)"],
    hardware: "Multi-qubit Rydberg blockade or decomposed CNOT/Toffoli tree.",
    uses: ["Multi-qubit Grover oracles & diffusion", "Arithmetic carry-out logic"],
    links: [REF.ibmGates("MCXGate"), REF.cirqGates]
  },
  M: {
    plain: "Projective Z-basis Measurement: collapses a qubit irreversibly into classical 0 (with probability |α|²) or 1 (with probability |β|²). Governed by the Born Rule!",
    basis: ["P(0) = |α|² → collapses to |0⟩", "P(1) = |β|² → collapses to |1⟩"],
    identities: ["Non-unitary & irreversible!", "To measure in X-basis: apply H before M", "To measure in Y-basis: apply S† then H before M"],
    hardware: "Superconducting: dispersive microwave readout (97–99.5% fidelity). Ions: state-selective fluorescence (>99.8%). Photons: SNSPD nanowire detectors (>98%).",
    uses: ["Reading classical output bits", "QEC syndrome extraction", "Teleportation Bell measurement"],
    links: [REF.ibmGates("Measure"), REF.cirqGates, REF.qsharpLib]
  },
  RESET: {
    plain: "Deterministically returns a qubit back to its ground state |0⟩ regardless of what state it was in (implemented physically via measure + conditional X flip or cooling).",
    basis: ["RESET(α|0⟩ + β|1⟩) → |0⟩"],
    identities: ["Non-unitary (discards prior state entropy)"],
    hardware: "Optical pumping on ions/dots; fast mid-circuit measure + conditional X pulse on superconducting chips.",
    uses: ["Reusing ancilla qubits in QEC rounds", "Initializing registers mid-circuit"],
    links: [REF.ibmGates("Reset"), REF.cirqGates, REF.qsharpLib]
  },
  BARRIER: {
    plain: "A visual and compiler fence across all wires — it applies NO physical gate, but prevents transpilers from merging/canceling gates across logical stages.",
    basis: ["No state change (purely structural directive)"],
    identities: ["Ignored by statevector math"],
    hardware: "Zero runtime (optional timing barrier in hardware schedulers).",
    uses: ["Separating oracle vs diffusion stages", "Preventing optimizer from erasing H·H teaching demos"],
    links: [REF.ibmGates("Barrier")]
  }
};

/* ==================== 2. PRESET CIRCUIT DOCUMENTATION ==================== */
const PRESET_DOCS = {
  bell_phi_plus: {
    summary: "The standard maximally entangled 2-qubit Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Zero rotation gates!",
    steps: [
      "H on q0 puts |00⟩ into equal superposition (|00⟩ + |10⟩)/√2.",
      "CX(0→1) flips q1 wherever q0 is 1, yielding (|00⟩ + |11⟩)/√2.",
      "Measuring either qubit individually gives 50/50 randomness, yet BOTH qubits ALWAYS agree (00 or 11)."
    ],
    insight: "Look at the Bloch spheres: both qubits shrink to radius |r| = 0 (purity P = 0.50). All information lives in the CORRELATION between them, not in either qubit alone!",
    links: [REF.wikiBell, REF.ibmBasicsInfo]
  },
  bell_phi_minus: {
    summary: "Bell state |Φ⁻⟩ = (|00⟩ − |11⟩)/√2 — identical Z-measurement probabilities to |Φ⁺⟩, but a hidden 180° relative phase!",
    steps: [
      "X on q0 prepares |10⟩.",
      "H on q0 turns it into |−0⟩ = (|00⟩ − |10⟩)/√2.",
      "CX(0→1) entangles into (|00⟩ − |11⟩)/√2."
    ],
    insight: "Check the Phase Wheels in the State tab: |00⟩ points at 0° while |11⟩ points at 180°. In the X-basis (apply H to both), |Φ⁻⟩ gives opposite outcomes while |Φ⁺⟩ gives matching outcomes!",
    links: [REF.wikiBell]
  },
  bell_psi_plus: {
    summary: "Anti-correlated Bell state |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2 — measuring 0 on one qubit guarantees 1 on the other.",
    steps: [
      "H on q0 and X on q1 prepare (|01⟩ + |11⟩)/√2.",
      "CX(0→1) flips q1 where q0=1 → (|01⟩ + |10⟩)/√2."
    ],
    insight: "This is the symmetric spin-zero triplet state |T₀⟩ used in quantum dot spin qubits and Superdense Coding.",
    links: [REF.wikiBell]
  },
  bell_psi_minus: {
    summary: "The antisymmetric Spin Singlet |Ψ⁻⟩ = (|01⟩ − |10⟩)/√2 — invariant under ANY identical rotation applied to both qubits!",
    steps: [
      "X on both q0 and q1 prepares |11⟩.",
      "H on q0 produces (|01⟩ − |11⟩)/√2.",
      "CX(0→1) gives (|01⟩ − |10⟩)/√2."
    ],
    insight: "This exact state powers the E91 QKD protocol, violates the CHSH Bell inequality maximally at 2√2 ≈ 2.83, and is the ground state of exchange-coupled double quantum dots!",
    links: [REF.wikiBell, REF.wikiE91]
  },
  swap_direct: {
    summary: "Directly exchanges the states of q0 and q1 using SWAP: |10⟩ → |01⟩.",
    steps: [
      "X on q0 initializes |10⟩.",
      "SWAP exchanges q0 and q1, producing |01⟩ with 100% probability."
    ],
    insight: "On physical chips with limited neighbor connectivity, compilers must insert SWAPs whenever distant qubits interact. Each SWAP costs 3 CNOTs on superconducting processors!",
    links: [REF.ibmGates("SwapGate")]
  },
  swap_3cx: {
    summary: "Handwritten exercise proof: constructs an exact SWAP gate purely from three alternating CNOT (CX) gates — zero rotation gates!",
    steps: [
      "Start: X on q0 gives |10⟩ (q0=1, q1=0).",
      "1st CX(0→1): q0=1 flips q1 → |11⟩.",
      "2nd CX(1→0): q1=1 flips q0 → |01⟩.",
      "3rd CX(0→1): q0=0 leaves q1 alone → |01⟩!"
    ],
    insight: "This algebraic identity works for ANY arbitrary superposition α|00⟩ + β|01⟩ + γ|10⟩ + δ|11⟩, not just basis states!",
    links: [REF.ibmGates("SwapGate"), REF.ibmGates("CXGate")]
  },
  cnot_test: {
    summary: "Simple CNOT truth-table demonstration: control q0=|1⟩ flips target q1=|0⟩ to |11⟩.",
    steps: [
      "X prepares q0=|1⟩, q1=|0⟩ → |10⟩.",
      "CX(0→1) checks q0==1, applies X to q1 → |11⟩."
    ],
    insight: "Try removing the X gate (to test |00⟩) or moving X to q1 (to test |01⟩) to verify all four rows of the CNOT truth table!",
    links: [REF.ibmGates("CXGate"), REF.ibmBasics]
  },
  superposition: {
    summary: "Uniform superposition across 4 qubits (all 16 basis states have amplitude 0.25 and probability 6.25%).",
    steps: [
      "Applying H to all 4 qubits transforms |0000⟩ into (1/4) Σ |x⟩ over x = 0000..1111."
    ],
    insight: "Notice how every qubit's Bloch sphere points along the +X equator (1, 0, 0) with purity P = 1.00 — uniform superposition alone is NOT entangled!",
    links: [REF.ibmBasics]
  },
  interference_demo: {
    summary: "Side-by-side comparison of constructive vs destructive quantum interference with ZERO rotation gates!",
    steps: [
      "Step 1: H puts both q0 and q1 into |+⟩ = (|0⟩+|1⟩)/√2 (50/50).",
      "Step 2: Z flips the phase of q1's |1⟩ component to |−⟩ = (|0⟩−|1⟩)/√2 (still 50/50!).",
      "Step 3: Second H interferes paths: q0 returns to |0⟩ (100%); q1 flips to |1⟩ (100%)!"
    ],
    insight: "This is the single clearest proof that relative phase (invisible to direct measurement!) changes real outcomes once amplitudes re-combine.",
    links: [REF.ibmBasics]
  },
  phase_kickback: {
    summary: "Demonstrates how a target qubit in |−⟩ kicks a 180° phase BACK onto the control qubit — the secret engine behind Deutsch-Jozsa, Bernstein-Vazirani, and QPE!",
    steps: [
      "Prepare control q0 in |+⟩ via H, and target q1 in |−⟩ via X then H.",
      "Apply CX(0→1): because X|−⟩ = −|−⟩, the minus sign kicks onto the |1⟩ branch of q0, turning q0 into |−⟩ while q1 stays |−⟩!",
      "Final H gates convert |−⟩|−⟩ deterministically into |11⟩ (100%)!"
    ],
    insight: "Classically, a control bit can never be modified by its target. In quantum mechanics, the kickback flows backward through relative phase!",
    links: [REF.ibmBasicsInfo]
  },
  teleport_1: {
    summary: "Classic 3-qubit Quantum Teleportation of state |1⟩ from Alice (q0) to Bob (q2) — ZERO rotation gates!",
    steps: [
      "Step 1 (Bell Pair): H on q1 + CX(1→2) shares |Φ⁺⟩ between Alice (q1) and Bob (q2).",
      "Step 2 (Message): X on q0 prepares Alice's unknown state |ψ⟩ = |1⟩.",
      "Step 3 (Bell Measurement): Alice applies CX(0→1) and H(0) to project q0, q1 onto the Bell basis.",
      "Step 4 (Deferred Correction): CX(1→2) and CZ(0→2) apply Bob's conditional X / Z corrections (00→I, 01→X, 10→Z, 11→ZX)."
    ],
    insight: "Check the State tab: q2 is |1⟩ with 100.0% certainty across ALL four combinations (00, 01, 10, 11) of Alice's qubits! By the No-Cloning Theorem, Alice's original state was destroyed to recreate it at Bob's end.",
    links: [REF.wikiTele, REF.ibmBasicsInfo]
  },
  teleport_plus: {
    summary: "Teleports the superposition state |+⟩ = (|0⟩+|1⟩)/√2 from q0 to q2 — and verifies phase fidelity using a final Hadamard!",
    steps: [
      "Prepare Alice's message qubit q0 in |+⟩ via H (0% rotation gates!).",
      "Share Bell pair |Φ⁺⟩ across q1–q2, run Alice's CX+H and Bob's CX+CZ corrections.",
      "Apply verification H on q2: because H|+⟩ = |0⟩, Bob measures 0 with 100.0% certainty!"
    ],
    insight: "Proves teleportation transfers BOTH amplitude AND quantum phase — not just classical 0/1 bits!",
    links: [REF.wikiTele]
  },
  superdense_00: {
    summary: "Superdense Coding sending classical message '00' using 1 qubit + 1 pre-shared Bell pair (Identity encoding I).",
    steps: ["Share |Φ⁺⟩ between Alice (q0) & Bob (q1).", "Alice applies I (no change) to encode '00' and sends q0 to Bob.", "Bob decodes with CX(0→1) + H(0) → reads |00⟩ with 100% certainty!"],
    insight: "Superdense Coding is the dual of Teleportation: Teleportation uses 2 classical bits to send 1 qubit; Superdense Coding uses 1 qubit to send 2 classical bits!",
    links: [REF.wikiSDC]
  },
  superdense_01: {
    summary: "Superdense Coding sending classical message '01' using 1 qubit + X encoding.",
    steps: ["Share |Φ⁺⟩.", "Alice applies X to encode '01' (turns |Φ⁺⟩ into |Ψ⁺⟩).", "Bob decodes with CX(0→1) + H(0) → reads |01⟩ (100%)!"],
    insight: "Notice how Alice only touches q0, yet Bob recovers a full 2-bit message from q0 + his half q1.",
    links: [REF.wikiSDC]
  },
  superdense_10: {
    summary: "Superdense Coding sending classical message '10' using 1 qubit + Z phase encoding.",
    steps: ["Share |Φ⁺⟩.", "Alice applies Z to encode '10' (turns |Φ⁺⟩ into |Φ⁻⟩).", "Bob decodes with CX(0→1) + H(0) → reads |10⟩ (100%)!"],
    insight: "Pure phase flip Z encodes the first bit — showing how phase carries real classical information inside entanglement!",
    links: [REF.wikiSDC]
  },
  superdense_11: {
    summary: "Superdense Coding sending classical message '11' using 1 qubit + X then Z encoding (equivalent to iY).",
    steps: ["Share |Φ⁺⟩.", "Alice applies X and Z to encode '11' (turns |Φ⁺⟩ into |Ψ⁻⟩).", "Bob decodes with CX(0→1) + H(0) → reads |11⟩ (100%)!"],
    insight: "All four 2-bit strings {00, 01, 10, 11} map cleanly to the four orthogonal Bell states {|Φ⁺⟩, |Ψ⁺⟩, |Φ⁻⟩, |Ψ⁻⟩}.",
    links: [REF.wikiSDC]
  },
  entanglement_swap: {
    summary: "The heart of a Quantum Repeater! Links Alice (q0) and Bob (q3) into an entangled Bell pair even though their qubits NEVER touched!",
    steps: [
      "Create two independent Bell pairs: (q0, q1) and (q2, q3).",
      "Middle repeater station performs a Bell measurement (CX + H) on q1 and q2.",
      "Corrections CX(2→3) and CZ(1→3) leave Alice (q0) and Bob (q3) in a pure entangled Bell pair |Φ⁺⟩!"
    ],
    insight: "Optical fiber loses photons exponentially (~0.2 dB/km). Quantum repeaters chain Entanglement Swapping segments together to build a continental Quantum Internet without cloning unknown qubits!",
    links: [REF.wikiEntSwap]
  },
  ghz4: {
    summary: "4-Qubit Greenberger–Horne–Zeilinger (GHZ) state: (|0000⟩ + |1111⟩)/√2.",
    steps: ["H on q0 puts it in |+⟩.", "Cascade CNOTs (0→1, 1→2, 2→3) spread entanglement to all 4 qubits."],
    insight: "Measuring ANY single qubit instantly collapses all 4 qubits to either all-0s or all-1s! Used in multi-party QKD, secret sharing, and distributed sensing.",
    links: [REF.wikiGHZ]
  },
  bb84_clean: {
    summary: "BB84 Quantum Key Distribution with NO eavesdropper! q0 tests Z-basis (bit=1); q1 tests X-basis (bit=1).",
    steps: [
      "Alice prepares bit 1 in Z-basis on q0 (X) and bit 1 in X-basis on q1 (X then H = |−⟩).",
      "Bob chooses the SAME bases (Z on q0, H on q1 to undo Alice's H).",
      "Measurement returns |11⟩ with 100.0% certainty — 0% Quantum Bit Error Rate (QBER)!"
    ],
    insight: "When Alice and Bob compare bases over a public classical channel (never revealing bits!), matching bases yield a provably secret key.",
    links: [REF.wikiBB84]
  },
  bb84_eve: {
    summary: "BB84 QKD WITH an eavesdropper (Eve)! Eve intercepts Alice's X-basis qubit (q1) and measures in the Z-basis (modeled via CNOT to Eve's ancilla q0).",
    steps: [
      "Alice sends bit 1 in the X-basis: X then H creates |−⟩ on q1.",
      "Eve measures in the wrong Z-basis (entangling q1 with Eve's ancilla q0 via CX).",
      "Bob applies H to measure in X-basis — instead of 100% |1⟩, Bob gets 50% |0⟩ and 50% |1⟩!"
    ],
    insight: "By the No-Cloning Theorem, Eve cannot copy |−⟩ before measuring. Her disturbance injects a massive 25% overall QBER (50% on intercepted X-basis bits), exposing her immediately!",
    links: [REF.wikiBB84]
  },
  e91_qkd: {
    summary: "Ekert-91 Entanglement-Based QKD using the spin singlet |Ψ⁻⟩ = (|01⟩ − |10⟩)/√2.",
    steps: [
      "A central source distributes singlet pair |Ψ⁻⟩ to Alice (q0) and Bob (q1).",
      "Both choose X-basis (H before measurement).",
      "Outcomes are |01⟩ or |10⟩ (100% perfectly anti-correlated!) so Bob simply flips his bit to match Alice's secret key."
    ],
    insight: "In E91, any eavesdropper breaks the CHSH Bell inequality violation (|S| drops from 2√2 ≈ 2.83 below the classical limit 2), alerting Alice and Bob with mathematical certainty!",
    links: [REF.wikiE91]
  },
  b92_qkd: {
    summary: "Bennett-92 simplified 2-state QKD using only non-orthogonal states |0⟩ (bit 0) and |+⟩ (bit 1).",
    steps: [
      "q0 carries Alice's bit 0 (|0⟩); q1 carries Alice's bit 1 (|+⟩).",
      "Bob tests q0 in the X-basis (H→M): if he ever sees |1⟩, it COULD NOT have been |+⟩, proving bit 0!",
      "Bob tests q1 in the Z-basis (M): if he ever sees |1⟩, it COULD NOT have been |0⟩, proving bit 1!"
    ],
    insight: "Non-orthogonality (⟨0|+⟩ = 1/√2 ≠ 0) means no eavesdropper can perfectly distinguish |0⟩ and |+⟩ without introducing errors.",
    links: [REF.wikiB92]
  },
  secret_sharing_3: {
    summary: "3-party Quantum Secret Sharing using a GHZ state (Hillery–Bužek–Berthiaume protocol).",
    steps: [
      "Create GHZ state (|000⟩ + |111⟩)/√2 across Alice, Bob & Charlie.",
      "All three measure in the X-basis (apply H to all 3).",
      "Notice the outcomes! ONLY even-parity strings (000, 011, 101, 110) ever appear (25% each) — so Alice's bit ALWAYS equals Bob XOR Charlie!"
    ],
    insight: "Neither Bob nor Charlie alone knows Alice's secret bit — they MUST collaborate to reconstruct it!",
    links: [REF.wikiGHZ]
  },
  shor_period2: {
    summary: "Rotation-free conceptual demo of Shor's period-finding step using f(x) = x mod 2 (period r = 2).",
    steps: [
      "H on x-register (q0, q1) creates equal superposition over x ∈ {0, 1, 2, 3}.",
      "Oracle CX(q1→q2) writes f(x) = x mod 2 into target q2 (entangling even/odd x).",
      "H on q0, q1 (a 2-qubit Hadamard interference transform) leaves q0=|0⟩ and q1 in {0, 1} — isolating frequencies at multiples of Q/r = 4/2 = 2!"
    ],
    insight: "Full Shor's algorithm uses modular exponentiation f(x)=a^x mod N + the Quantum Fourier Transform (QFT) to factor RSA moduli in O(b³) polynomial time! See the full Cryptography Guide in Docs.",
    links: [REF.wikiShor, REF.ibmQft]
  },
  lwe_parity_toy: {
    summary: "Educational analogy of Lattice Learning With Errors (b = A·s + e mod 2): exact linear parity corrupted by a small noise bit.",
    steps: [
      "Secret s₀ = 1 on q0; public row mixing s₁ in superposition on q1.",
      "Parity checks compute s₀⊕s₁ into q2 and copy s₀ into q3.",
      "Final X on q3 injects a tiny 'error bit e' — mimicking how LWE hides secret vectors behind small random noise!"
    ],
    insight: "Without error e, Gaussian elimination breaks linear equations instantly. Adding tiny discrete-Gaussian noise e in ~1,000 dimensions turns the problem into worst-case hard lattice cryptography (ML-KEM / ML-DSA). Open the Cryptography Guide in Docs for the full deep dive!",
    links: [REF.nistPqc, REF.nptelLatt1, REF.nptelLatt2]
  },
  qdot_singlet: {
    summary: "Double Quantum Dot Spin Singlet |S⟩ = (|↑↓⟩ − |↓↑⟩)/√2 (same as Bell |Ψ⁻⟩) — the natural ground state of two coupled electrons in silicon!",
    steps: [
      "X on both dots prepares |11⟩ (spin down-down).",
      "H on q0 + CX(0→1) creates antisymmetric spin singlet (|01⟩ − |10⟩)/√2."
    ],
    insight: "In Loss–DiVincenzo & Singlet–Triplet (S–T₀) silicon spin qubits, |S⟩ serves as logical |0⟩ because the Pauli Exclusion Principle lets both electrons sit in the same dot (0,2)!",
    links: [REF.wikiQdot, REF.wikiPSB]
  },
  qdot_triplet0: {
    summary: "Double Quantum Dot Triplet State |T₀⟩ = (|↑↓⟩ + |↓↑⟩)/√2 (same as Bell |Ψ⁺⟩) — logical |1⟩ of an S–T₀ spin qubit!",
    steps: [
      "H on q0 + X on q1 + CX(0→1) produces symmetric spin-zero triplet (|01⟩ + |10⟩)/√2."
    ],
    insight: "Because |T₀⟩ is symmetric in spin, the Pauli Exclusion Principle blocks both electrons from tunneling into the same dot (Pauli Spin Blockade), allowing clean electrical charge-sensor readout!",
    links: [REF.wikiQdot, REF.wikiPSB]
  },
  qdot_sqrt_swap_ent: {
    summary: "Native Quantum Dot entangling operation! One exchange-interaction pulse J(t) implements √SWAP — zero CNOTs or rotations required!",
    steps: [
      "X on dot q0 prepares |10⟩ (spin ↑↓).",
      "Voltage pulse lowers barrier between dots briefly → √SWAP produces ((1+i)|10⟩ + (1−i)|01⟩)/2 (maximally entangled!)."
    ],
    insight: "Look at the Bloch spheres: both spin dots drop to radius |r| = 0 (purity 0.50)! Silicon spin qubits achieve densities of ~100 million qubits/cm² and T₂ > 10 ms on purified Si-28 wafers.",
    links: [REF.wikiQdot, REF.wikiSSwap]
  },
  qdot_exchange_swap: {
    summary: "Two consecutive √SWAP exchange pulses produce an exact full SWAP gate: |10⟩ → |01⟩.",
    steps: [
      "Start with spin state |10⟩.",
      "1st √SWAP creates maximally entangled superposition.",
      "2nd √SWAP interferes the amplitudes to move the spin cleanly into dot q1 (|01⟩, 100%)!"
    ],
    insight: "This also proves the fundamental identity (√SWAP)² = SWAP — the basis of Heisenberg exchange gates in semiconductor quantum dot arrays.",
    links: [REF.wikiQdot, REF.wikiSSwap]
  },
  qdot_psb_readout: {
    summary: "Models Singlet/Triplet readout conversion (Pauli Spin Blockade maps |S⟩ vs |T₀⟩ deterministically to distinct charge states!).",
    steps: [
      "Prepare spin singlet |S⟩ = |Ψ⁻⟩ on dots q0, q1.",
      "Apply Bell analyzer CX(0→1) then H(0).",
      "Output is |11⟩ with 100% certainty (whereas |T₀⟩ maps to |01⟩ — distinguish them with a single bit readout!)."
    ],
    insight: "Try changing the first two gates to prepare |T₀⟩ (remove X on q0) and watch the output flip cleanly from |11⟩ to |01⟩!",
    links: [REF.wikiPSB]
  },
  qdot_chain_3: {
    summary: "Nearest-neighbor 3-dot silicon spin chain entangled with CZ gates (precursor to a 1D cluster state for measurement-based computing).",
    steps: [
      "H initializes all 3 dots in |+++⟩.",
      "CZ(0,1) and CZ(1,2) apply nearest-neighbor Ising phases along the linear dot array."
    ],
    insight: "Linear spin-dot chains map naturally to silicon foundry layouts where each dot only talks to its immediate neighbor.",
    links: [REF.wikiQdot]
  },
  grover2: {
    summary: "Exact worked 2-qubit Grover search finding marked state |11⟩ with 100% probability in ONE iteration — zero rotation gates!",
    steps: [
      "Step 1 (Superposition): H on q0, q1 prepares 0.5(|00⟩+|01⟩+|10⟩+|11⟩) — each 25%.",
      "Step 2 (Oracle): CZ flips ONLY the sign of |11⟩ to −0.5 (still 25% each!).",
      "Step 3 (Diffusion): H-X-CZ-X-H reflects amplitudes about the mean ā = 0.25: non-marked states cancel to 2(0.25)−0.5 = 0; |11⟩ amplifies to 2(0.25)−(−0.5) = 1.0 (100%!)."
    ],
    insight: "Matches the full worked math example in the 'Amplitudes, Phase & Interference' Guide! Click Guides inside Docs to read every step.",
    links: [REF.ibmGrover, REF.qiskitGroverOp]
  },
  grover2_10: {
    summary: "2-qubit Grover search marking |10⟩ instead of |11⟩ (wraps CZ with X on q1) — 100% certainty in 1 step!",
    steps: [
      "Equal superposition via H on both qubits.",
      "Oracle X(1)·CZ·X(1) flips the sign ONLY of |10⟩.",
      "Standard diffusion H-X-CZ-X-H amplifies |10⟩ to 100%!"
    ],
    insight: "Wrapping CZ with X on qubits that should be 0 lets you mark ANY 2-bit target string!",
    links: [REF.ibmGrover]
  },
  grover3_111: {
    summary: "3-qubit Grover search using the 3-qubit CCZ gate — boosts |111⟩ from 12.5% to 78.125% in a single iteration (zero rotations)!",
    steps: [
      "H on q0, q1, q2 prepares 8-state equal superposition (12.5% each).",
      "CCZ oracle flips phase of |111⟩.",
      "3-qubit diffusion H-X-CCZ-X-H reflects all 8 amplitudes about their mean, lifting |111⟩ to 78.1% (a 2nd iteration lifts it to 94.5%!)."
    ],
    insight: "Grover finds 1 item in N in O(√N) steps — a provably optimal quadratic speedup (requiring AES-256 instead of AES-128 for post-quantum symmetry).",
    links: [REF.ibmGrover]
  },
  bv101: {
    summary: "Bernstein–Vazirani algorithm recovering secret bitstring s = 101 in ONE single oracle query (classically takes 3 queries!).",
    steps: [
      "Prepare target ancilla q3 in |−⟩ via X+H; query qubits q0..q2 in |+++⟩ via H.",
      "Oracle encodes s=101 by placing CX gates from q0 (bit 1) and q2 (bit 1) into q3 — skipping q1 (bit 0).",
      "Phase kickback writes (−1)^(s·x) onto q0..q2; final H gates read out s = 101 with 100% certainty!"
    ],
    insight: "For an n-bit secret string, Bernstein–Vazirani needs 1 query vs n classical queries!",
    links: [REF.wikiBV]
  },
  dj_balanced: {
    summary: "Deutsch–Jozsa algorithm with a balanced oracle — non-zero output |11⟩ on q0, q1 proves f(x) is balanced in 1 query!",
    steps: [
      "Prepare ancilla q2 in |−⟩; query qubits q0, q1 in |++⟩.",
      "Balanced oracle CX(0→2) + CX(1→2) computes f(x) = x₀ ⊕ x₁.",
      "Final H gates interfere amplitudes: |00⟩ cancels to 0% and |11⟩ jumps to 100%!"
    ],
    insight: "Classically, verifying balanced vs constant deterministically needs 2^(n−1)+1 queries. Deutsch–Jozsa does it in just ONE query!",
    links: [REF.wikiDJ]
  },
  dj_constant: {
    summary: "Deutsch–Jozsa algorithm with a constant oracle f(x) = 0 — output |00⟩ on q0, q1 proves f(x) is constant in 1 query!",
    steps: ["Superposition + ancilla |−⟩.", "Constant oracle applies I (no phase kickback).", "Final H gates undo the initial H gates → |00⟩ with 100% certainty!"],
    insight: "Compare directly against Deutsch-Jozsa (Balanced) to see constructive vs destructive interference at |00⟩!",
    links: [REF.wikiDJ]
  },
  qec_bitflip: {
    summary: "3-qubit Bit-Flip Quantum Error Correction code! Encodes logical |1⟩ → |111⟩, injects an X error on q1, and extracts the error syndrome without collapsing the logical qubit!",
    steps: [
      "Encode: X(0) prepares logical |1⟩; CX(0→1) and CX(0→2) spread it to |111⟩.",
      "Inject Error: X(1) flips q1 → |101⟩.",
      "Syndrome Extraction: q3 = q0⊕q1 (=1) and q4 = q1⊕q2 (=1). Syndrome '11' pinpoints the error on q1!"
    ],
    insight: "Error syndromes measure parity RELATIONSHIPS between data qubits without reading their secret state. Real fault-tolerant hardware uses Surface Codes (~1,000 physical/logical) or quantum LDPC codes (~10–30 physical/logical)!",
    links: [REF.wikiQEC]
  },
  toffoli_demo: {
    summary: "Cascade of 3-qubit Toffoli (CCX) and 4-qubit MCX (C3X) reversible AND logic gates.",
    steps: ["H creates equal superposition across q0, q1, q2.", "CCX flips q2 when q0=q1=1.", "C3X flips q3 only when q0=q1=q2=1."],
    insight: "Multi-controlled X gates are fundamental in quantum arithmetic, Grover reflections, and classical reversible logic.",
    links: [REF.ibmGates("CCXGate"), REF.ibmGates("MCXGate")]
  },
  qft3: {
    summary: "3-Qubit Quantum Fourier Transform (initialized to |101⟩). Uses controlled-phase CP(π/2), CP(π/4) gates + final SWAP.",
    steps: ["X prepares |101⟩.", "Layers of H and controlled-phase CP(π/2^k) rotate amplitudes into the Fourier frequency basis.", "SWAP(0,2) reverses qubit order to match standard QFT convention."],
    insight: "Computes the Fourier transform of 2ⁿ amplitudes in just O(n²) gates (vs O(n·2ⁿ) classically) — the powerhouse inside Shor's Algorithm and Phase Estimation!",
    links: [REF.ibmQft]
  },
  swap_test: {
    summary: "Quantum Swap Test: measures the overlap |⟨ψ|φ⟩|² between two unknown quantum states using Fredkin (CSWAP)!",
    steps: ["Ancilla q0 in |+⟩; prepare identical states on q1 and q2 via RY(π/3).", "CSWAP conditionally swaps q1 and q2.", "Final H on q0 gives P(q0=0) = (1 + |⟨ψ|φ⟩|²)/2 — 100% here because states are identical!"],
    insight: "Try changing RY on q2 to −π/3 or π to watch P(q0=0) drop toward 50% as states become orthogonal!",
    links: [REF.wikiSwap]
  },
  teleport: {
    summary: "General Quantum Teleportation transferring an arbitrary complex state RY(π/3)·T|0⟩ (with non-trivial angle AND phase!) from q0 to q2.",
    steps: ["Prepare RY(π/3)·T|0⟩ on q0 (75% |0⟩, 25% |1⟩, +45° phase).", "Share Bell pair |Φ⁺⟩ on q1–q2.", "Alice runs CX+H; Bob applies CX+CZ corrections."],
    insight: "Verify Bob's q2 probability is EXACTLY 75% |0⟩ and 25% |1⟩ — regardless of Alice's 4 random Bell outcomes (00, 01, 10, 11)!",
    links: [REF.wikiTele]
  },
  ising_qaoa: {
    summary: "One layer of QAOA (Quantum Approximate Optimization Algorithm) with RZZ problem entanglers and RX mixer rotations.",
    steps: ["H prepares uniform superposition over all 16 solutions.", "RZZ(π/3) assigns phase penalties along a 4-qubit ring.", "RX(π/4) mixes amplitudes to steer probability toward low-energy solutions."],
    insight: "A leading hybrid quantum-classical algorithm for combinatorial optimization (MaxCut, logistics, scheduling).",
    links: [REF.wikiQaoa]
  }
};

/* ==================== 3. FULL CONCEPT & REFERENCE GUIDES ==================== */
const CONCEPT_GUIDES = [
  {
    id: "interference",
    title: "Amplitudes, Phase & Interference",
    tag: "Core Concepts",
    html: `
      <h3>How Quantum Operations Manipulate Amplitudes and Phases</h3>
      <p class="doc-callout"><strong>Core Idea:</strong> Quantum gates change the <em>amplitudes</em> and <em>relative phases</em> of superposed states so that <strong>interference</strong> reinforces right answers and cancels wrong ones.</p>
      <ul>
        <li><strong>Amplitude:</strong> Complex number whose squared magnitude gives probability (Born Rule: <code>P = |α|²</code>).</li>
        <li><strong>Phase:</strong> Relative angle of complex amplitudes — invisible to immediate Z-basis measurement, yet decisive once gates mix paths!</li>
        <li><strong>Interference:</strong> When two paths reach the same outcome, amplitudes add <em>before</em> squaring: <code>P = |α + β|² = |α|² + |β|² + 2·Re(α*β)</code>.</li>
      </ul>

      <h4>Constructive vs. Destructive Interference</h4>
      <table class="doc-table">
        <tr><th>Type</th><th>Relative Phase</th><th>Amplitude Sum</th><th>Probability</th></tr>
        <tr><td>Constructive</td><td>0° (aligned)</td><td><code>0.5 + 0.5 = 1.0</code></td><td><code>|1.0|² = 100%</code></td></tr>
        <tr><td>Destructive</td><td>180° (opposite)</td><td><code>0.5 − 0.5 = 0.0</code></td><td><code>|0.0|² = 0%</code></td></tr>
      </table>

      <h4>Complete Worked 2-Qubit Example: Grover Search for |11⟩ (Zero Rotations!)</h4>
      <ol>
        <li><strong>Equal Superposition (H on q0, q1):</strong> Every basis state <code>00, 01, 10, 11</code> has amplitude <code>+0.5</code> (25% probability each).</li>
        <li><strong>Phase Marking Oracle (CZ):</strong> Flips ONLY <code>|11⟩</code> to <code>−0.5</code>. Probabilities are <em>still</em> 25% each!</li>
        <li><strong>Grover Diffusion (reflect about mean ā):</strong> Mean is <code>ā = (0.5 + 0.5 + 0.5 − 0.5) / 4 = 0.25</code>.
          <ul>
            <li>For <code>00, 01, 10</code>: <code>2(0.25) − 0.5 = 0</code> (0% probability — cancelled!)</li>
            <li>For <code>11</code>: <code>2(0.25) − (−0.5) = 1.0</code> (<strong>100% probability!</strong>)</li>
          </ul>
        </li>
      </ol>
      <p><button class="btn sm primary" data-load-preset="grover2">▶ Load Grover Search (|11⟩)</button> <button class="btn sm ghost" data-load-preset="interference_demo">▶ Load H·H vs H·Z·H</button></p>

      <h4>Classical vs. Quantum Computing</h4>
      <table class="doc-table">
        <tr><th>Feature</th><th>Classical</th><th>Quantum</th></tr>
        <tr><td>Unit</td><td>Bit (0 or 1)</td><td>Qubit (<code>α|0⟩ + β|1⟩</code>)</td></tr>
        <tr><td>Probabilities</td><td>Strictly non-negative [0, 1]</td><td>Squared complex amplitudes (<code>|α|²</code>)</td></tr>
        <tr><td>Combining paths</td><td>Always adds probability</td><td>Can add OR subtract (interference!)</td></tr>
        <tr><td>Evolution</td><td>Irreversible (AND/OR)</td><td>Unitary &amp; reversible (<code>U†U = I</code>)</td></tr>
        <tr><td>Readout</td><td>Reads stored bit</td><td>Samples outcome &amp; collapses state</td></tr>
      </table>

      <div class="doc-links">
        <a href="${REF.ibmBasics.url}" target="_blank" rel="noopener">${REF.ibmBasics.label} ↗</a>
        <a href="${REF.ibmGrover.url}" target="_blank" rel="noopener">${REF.ibmGrover.label} ↗</a>
        <a href="${REF.qiskitGroverOp.url}" target="_blank" rel="noopener">${REF.qiskitGroverOp.label} ↗</a>
      </div>
    `
  },
  {
    id: "states_bloch",
    title: "Superposition, Dirac & Bloch Sphere",
    tag: "Fundamentals",
    html: `
      <h3>Quantum States, Wavefunctions &amp; the Bloch Sphere</h3>
      <p>A single qubit lives in a 2D complex Hilbert space <code>ℂ²</code> and is written in Dirac bra-ket notation as:</p>
      <div class="doc-formula">|ψ⟩ = α|0⟩ + β|1⟩ = cos(θ/2)|0⟩ + e^(iφ)·sin(θ/2)|1⟩, &nbsp;&nbsp; |α|² + |β|² = 1</div>
      <ul>
        <li><strong>Normalization (<code>|α|² + |β|² = 1</code>):</strong> Total probability is always 100%, guaranteed because every quantum gate is <strong>unitary</strong> (<code>U†U = I</code>).</li>
        <li><strong>Schrödinger Equation:</strong> <code>iℏ ∂|ψ⟩/∂t = Ĥ|ψ⟩</code> drives continuous unitary time evolution <code>U(t) = e^(−iĤt/ℏ)</code>.</li>
        <li><strong>Polar angle θ ∈ [0, π]:</strong> Sets the <code>|0⟩</code> vs <code>|1⟩</code> split (<code>θ=0</code> North Pole <code>|0⟩</code>, <code>θ=π</code> South Pole <code>|1⟩</code>, <code>θ=π/2</code> Equator <code>|+⟩, |−⟩, |i⟩, |−i⟩</code>).</li>
        <li><strong>Azimuthal angle φ ∈ [0, 2π):</strong> Sets the hidden relative phase ("longitude") that drives interference.</li>
        <li><strong>Bloch Radius |r|:</strong> <code>|r| = 1</code> for pure states on the surface; <code>|r| &lt; 1</code> inside the sphere for entangled or decohered mixed states!</li>
        <li><strong>No-Cloning Theorem:</strong> Unknown quantum states cannot be copied — foundational for quantum cryptography &amp; teleportation!</li>
      </ul>

      <h4>Key Single-Qubit States</h4>
      <table class="doc-table">
        <tr><th>State</th><th>Ket Formula</th><th>Bloch (x, y, z)</th><th>P(0) / P(1)</th></tr>
        <tr><td><code>|0⟩</code></td><td><code>|0⟩</code></td><td>(0, 0, +1)</td><td>100% / 0%</td></tr>
        <tr><td><code>|1⟩</code></td><td><code>|1⟩</code></td><td>(0, 0, −1)</td><td>0% / 100%</td></tr>
        <tr><td><code>|+⟩</code></td><td><code>(|0⟩+|1⟩)/√2</code></td><td>(+1, 0, 0)</td><td>50% / 50%</td></tr>
        <tr><td><code>|−⟩</code></td><td><code>(|0⟩−|1⟩)/√2</code></td><td>(−1, 0, 0)</td><td>50% / 50%</td></tr>
        <tr><td><code>|i⟩</code></td><td><code>(|0⟩+i|1⟩)/√2</code></td><td>(0, +1, 0)</td><td>50% / 50%</td></tr>
        <tr><td><code>|−i⟩</code></td><td><code>(|0⟩−i|1⟩)/√2</code></td><td>(0, −1, 0)</td><td>50% / 50%</td></tr>
      </table>

      <div class="doc-callout"><strong>Measurement Collapse:</strong> Reading a qubit projects it irreversibly onto <code>|0⟩</code> or <code>|1⟩</code> with true fundamental randomness (confirmed by loophole-free Bell tests). Defer measurements until the end of algorithms!</div>
      <div class="doc-links">
        <a href="${REF.ibmBasicsInfo.url}" target="_blank" rel="noopener">${REF.ibmBasicsInfo.label} ↗</a>
        <a href="${REF.ibmBasics.url}" target="_blank" rel="noopener">${REF.ibmBasics.label} ↗</a>
      </div>
    `
  },
  {
    id: "entanglement",
    title: "Multi-Qubit Entanglement & Bell States",
    tag: "Multi-Qubit",
    html: `
      <h3>Tensor Products, Exponential Scaling &amp; Entanglement</h3>
      <p>Combining qubits uses the tensor product <code>⊗</code>, multiplying Hilbert space dimensions: <em>n</em> qubits need <strong>2ⁿ complex amplitudes</strong> (a <code>2ⁿ × 2ⁿ</code> unitary matrix for a full gate).</p>
      <table class="doc-table">
        <tr><th>Qubits (n)</th><th>Basis States (2ⁿ)</th><th>Classical RAM Needed</th><th>Hardware Analogy</th></tr>
        <tr><td>10</td><td>1,024</td><td>32 KB</td><td>Pocket calculator</td></tr>
        <tr><td>20</td><td>~1.05 million</td><td>32 MB</td><td>Smartphone</td></tr>
        <tr><td>30</td><td>~1.07 billion</td><td>32 GB</td><td>High-end workstation</td></tr>
        <tr><td>40</td><td>~1.1 trillion</td><td>32 TB</td><td>Large HPC cluster</td></tr>
        <tr><td>50</td><td>~1.13 quadrillion</td><td><strong>32 PB</strong></td><td>Exceeds supercomputers!</td></tr>
      </table>

      <h4>The Four Maximally Entangled Bell States</h4>
      <table class="doc-table">
        <tr><th>State</th><th>Formula</th><th>How to Build</th><th>Key Role</th></tr>
        <tr><td><code>|Φ⁺⟩</code></td><td><code>(|00⟩ + |11⟩)/√2</code></td><td>H(0), CX(0,1)</td><td>Quantum Teleportation</td></tr>
        <tr><td><code>|Φ⁻⟩</code></td><td><code>(|00⟩ − |11⟩)/√2</code></td><td>X(0), H(0), CX(0,1)</td><td>Phase-flipped ZZ eigenstate</td></tr>
        <tr><td><code>|Ψ⁺⟩</code></td><td><code>(|01⟩ + |10⟩)/√2</code></td><td>H(0), X(1), CX(0,1)</td><td>Superdense Coding / Dot |T₀⟩</td></tr>
        <tr><td><code>|Ψ⁻⟩</code></td><td><code>(|01⟩ − |10⟩)/√2</code></td><td>X(0), X(1), H(0), CX(0,1)</td><td>Spin Singlet / E91 QKD</td></tr>
      </table>
      <p><strong>CHSH Bell Inequality:</strong> Classical local hidden-variable theories obey <code>|⟨AB⟩ + ⟨AB'⟩ + ⟨A'B⟩ − ⟨A'B'⟩| ≤ 2</code>. Entangled quantum states reach <strong>2√2 ≈ 2.83</strong> — experimentally confirmed at &gt;15σ significance! (Note: individual measurement outcomes are still random, so entanglement alone cannot send faster-than-light messages.)</p>
      <p><button class="btn sm primary" data-load-preset="bell_phi_plus">▶ Load |Φ⁺⟩</button> <button class="btn sm ghost" data-load-preset="bell_psi_minus">▶ Load |Ψ⁻⟩</button> <button class="btn sm ghost" data-load-preset="ghz4">▶ Load 4q GHZ</button></p>
      <div class="doc-links">
        <a href="${REF.wikiBell.url}" target="_blank" rel="noopener">${REF.wikiBell.label} ↗</a>
        <a href="${REF.wikiGHZ.url}" target="_blank" rel="noopener">${REF.wikiGHZ.label} ↗</a>
      </div>
    `
  },
  {
    id: "two_qubit_workshop",
    title: "Two-Qubit Gate Workshop (No Rotations)",
    tag: "Workshops",
    html: `
      <h3>Understanding Two-Qubit Matrices, CNOT, SWAP &amp; CU</h3>
      <p>Matrix dimensions grow exponentially: 1-qubit state = 2×1 vector (gate 2×2); 2-qubit state = 4×1 vector (gate 4×4); <em>n</em>-qubit state = 2ⁿ×1 vector (gate 2ⁿ×2ⁿ).</p>
      <h4>1. SWAP Gate</h4>
      <div class="doc-formula">SWAP(|q0, q1⟩) = |q1, q0⟩ &nbsp;&nbsp;|&nbsp;&nbsp; |10⟩ → |01⟩, |01⟩ → |10⟩</div>
      <h4>2. CNOT (CX) Truth Table (control = q0, target = q1)</h4>
      <table class="doc-table">
        <tr><th>Input |q0, q1⟩</th><th>Control q0 == 1?</th><th>Output</th></tr>
        <tr><td><code>|00⟩</code></td><td>No → do nothing</td><td><code>|00⟩</code></td></tr>
        <tr><td><code>|01⟩</code></td><td>No → do nothing</td><td><code>|01⟩</code></td></tr>
        <tr><td><code>|10⟩</code></td><td>Yes → apply X to q1</td><td><code>|11⟩</code></td></tr>
        <tr><td><code>|11⟩</code></td><td>Yes → apply X to q1</td><td><code>|10⟩</code></td></tr>
      </table>
      <h4>3. Exercise: Construct SWAP using 3 CNOTs!</h4>
      <div class="doc-formula">CX(q0, q1) · CX(q1, q0) · CX(q0, q1) ≡ SWAP</div>
      <p>Trace <code>|10⟩</code> step by step: <code>|10⟩ —CX(0,1)→ |11⟩ —CX(1,0)→ |01⟩ —CX(0,1)→ |01⟩</code>!</p>
      <p><button class="btn sm primary" data-load-preset="swap_3cx">▶ Load SWAP via 3 CNOTs</button> <button class="btn sm ghost" data-load-preset="swap_direct">▶ Load Direct SWAP</button> <button class="btn sm ghost" data-load-preset="cnot_test">▶ Load CNOT Test</button></p>
      <div class="doc-links">
        <a href="${REF.ibmGates("CXGate").url}" target="_blank" rel="noopener">${REF.ibmGates("CXGate").label} ↗</a>
        <a href="${REF.ibmGates("SwapGate").url}" target="_blank" rel="noopener">${REF.ibmGates("SwapGate").label} ↗</a>
      </div>
    `
  },
  {
    id: "quantum_dots",
    title: "Quantum Dots & Physical Qubit Hardware",
    tag: "Hardware",
    html: `
      <h3>Semiconductor Quantum Dots (Silicon Spin Qubits)</h3>
      <p>A <strong>quantum dot</strong> is a tiny nanoscale "artificial atom" etched into a semiconductor (typically isotopically purified <strong>²⁸Si</strong>, removing 99.9% of magnetic ²⁹Si nuclei). It traps individual electrons whose spin-up <code>|↑⟩</code> and spin-down <code>|↓⟩</code> (or double-dot <strong>Singlet |S⟩ / Triplet |T₀⟩</strong> states) encode qubits!</p>
      <ul>
        <li><strong>Native Entangling Gate — √SWAP:</strong> Lowering the electrostatic barrier between two neighboring dots activates the Heisenberg exchange interaction <code>J(t) S₁·S₂</code>, performing <strong>√SWAP</strong> directly in nanoseconds (two pulses = full <strong>SWAP</strong>!).</li>
        <li><strong>Pauli Spin Blockade Readout:</strong> Maps the antisymmetric Singlet <code>|S⟩</code> and symmetric Triplet <code>|T₀⟩</code> onto distinct charge states detectable by a nearby charge sensor.</li>
        <li><strong>Massive Density Advantage:</strong> Reach ~<strong>100 million qubits/cm²</strong> and leverage existing 300 mm CMOS semiconductor foundry manufacturing (Intel, imec, GlobalFoundries)!</li>
        <li><strong>Coherence:</strong> <code>T₂ &gt; 10 ms</code> on purified ²⁸Si wafers (100× longer than typical transmons!), though tiny dimensions make them sensitive to nearby gate-electrode charge noise.</li>
      </ul>
      <p>
        <button class="btn sm primary" data-load-preset="qdot_sqrt_swap_ent">▶ √SWAP Entangler</button>
        <button class="btn sm ghost" data-load-preset="qdot_exchange_swap">▶ √SWAP² = SWAP</button>
        <button class="btn sm ghost" data-load-preset="qdot_singlet">▶ Singlet |S⟩</button>
        <button class="btn sm ghost" data-load-preset="qdot_psb_readout">▶ Pauli Spin Blockade</button>
      </p>

      <h4>Physical Qubit Platform Comparison (2024 Benchmarks)</h4>
      <table class="doc-table">
        <tr><th>Platform</th><th>T₁ / T₂ Coherence</th><th>Gate Speed</th><th>Native 2Q Gate</th><th>Key Strength / Leaders</th></tr>
        <tr><td><strong>Superconducting</strong> (Transmon)</td><td>100–500 µs / 50–300 µs</td><td>10–100 ns</td><td>ECR, CZ, iSWAP</td><td>Fast gates, chip fabrication · IBM, Google, Rigetti</td></tr>
        <tr><td><strong>Trapped Ion</strong> (Yb⁺, Ba⁺)</td><td>Seconds–Minutes</td><td>0.1–10 ms</td><td>Mølmer–Sørensen (RXX)</td><td>Highest fidelity (99.9%), all-to-all · IonQ, Quantinuum</td></tr>
        <tr><td><strong>Silicon Quantum Dots</strong></td><td>&gt;10 ms (²⁸Si)</td><td>10–100 ns</td><td><strong>√SWAP</strong>, CZ</td><td>~10⁸ qubits/cm², CMOS foundry · Intel, QuTech, Diraq</td></tr>
        <tr><td><strong>Photonic</strong> (Single Photons)</td><td>Channel-limited (~0.2 dB/km fiber)</td><td>Near light speed</td><td>Beam-splitter / Fusion</td><td>Room temp, quantum internet · PsiQuantum, QuiX</td></tr>
        <tr><td><strong>Neutral Atom</strong></td><td>Seconds</td><td>~µs</td><td>Rydberg CZ / CCZ</td><td>Reconfigurable arrays, 1000+ atoms · QuEra, Pasqal</td></tr>
        <tr><td><strong>Topological</strong> (Majorana)</td><td>Theoretical intrinsic protection</td><td>—</td><td>Braiding</td><td>Lower QEC overhead if realized · Microsoft</td></tr>
      </table>
      <p><strong>Single-Photon Sources for Photonics:</strong> Quantum dots (on-demand deterministic!), diamond NV centers, and SPDC (spontaneous parametric down-conversion). Optical encodings include polarization, path, time-bin, and OAM.</p>
      <div class="doc-links">
        <a href="${REF.wikiQdot.url}" target="_blank" rel="noopener">${REF.wikiQdot.label} ↗</a>
        <a href="${REF.wikiPSB.url}" target="_blank" rel="noopener">${REF.wikiPSB.label} ↗</a>
        <a href="${REF.wikiSSwap.url}" target="_blank" rel="noopener">${REF.wikiSSwap.label} ↗</a>
      </div>
    `
  },
  {
    id: "comms",
    title: "Quantum Communications & Networking",
    tag: "Communications",
    html: `
      <h3>Moving Quantum Information Across Fiber &amp; Satellites</h3>
      <p>Because optical fiber loses photons exponentially (~<strong>0.2 dB/km</strong> at 1550 nm C-band) and the <strong>No-Cloning Theorem</strong> forbids amplifying an unknown quantum state, quantum networks rely on entanglement distribution, teleportation, and quantum repeaters.</p>

      <h4>1. Quantum Teleportation Protocol</h4>
      <p>Transfers an unknown state <code>|ψ⟩ = α|0⟩ + β|1⟩</code> from Alice (q0) to Bob (q2) using 1 pre-shared Bell pair <code>|Φ⁺⟩</code> and 2 classical bits:</p>
      <table class="doc-table">
        <tr><th>Alice's Bits (q0, q1)</th><th>Bob's State</th><th>Correction Applied</th><th>Recovered State</th></tr>
        <tr><td><code>00</code></td><td><code>α|0⟩ + β|1⟩</code></td><td><code>I</code> (none)</td><td><code>|ψ⟩</code></td></tr>
        <tr><td><code>01</code></td><td><code>α|1⟩ + β|0⟩</code></td><td><code>X</code></td><td><code>|ψ⟩</code></td></tr>
        <tr><td><code>10</code></td><td><code>α|0⟩ − β|1⟩</code></td><td><code>Z</code></td><td><code>|ψ⟩</code></td></tr>
        <tr><td><code>11</code></td><td><code>α|1⟩ − β|0⟩</code></td><td><code>Z·X</code></td><td><code>|ψ⟩</code></td></tr>
      </table>

      <h4>2. Superdense Coding (Reverse Teleportation)</h4>
      <p>Sends <strong>2 classical bits</strong> by transmitting just <strong>1 physical qubit</strong> using a pre-shared Bell pair: <code>00 → I</code>, <code>01 → X</code>, <code>10 → Z</code>, <code>11 → X·Z</code>. Bob runs CX + H to distinguish all 4 Bell states with 100% accuracy!</p>

      <h4>3. Quantum Repeaters &amp; Satellite Links</h4>
      <ul>
        <li><strong>Entanglement Swapping:</strong> Links remote Alice and Bob via Bell measurement at an intermediate repeater node — neither end ever interacts directly!</li>
        <li><strong>Satellite QKD (Micius):</strong> Space avoids atmospheric loss — demonstrated 1,200 km QKD (2017) and 1,120 km entanglement distribution (2020).</li>
        <li><strong>Modular Quantum Computing:</strong> Connects separate cryogenic chips with photonic links (currently 10–10,000 Bell pairs/sec).</li>
      </ul>
      <p>
        <button class="btn sm primary" data-load-preset="teleport_1">▶ Teleport |1⟩</button>
        <button class="btn sm ghost" data-load-preset="teleport_plus">▶ Teleport |+⟩</button>
        <button class="btn sm ghost" data-load-preset="superdense_11">▶ Superdense (11)</button>
        <button class="btn sm ghost" data-load-preset="entanglement_swap">▶ Entanglement Swapping</button>
      </p>
      <div class="doc-links">
        <a href="${REF.wikiTele.url}" target="_blank" rel="noopener">${REF.wikiTele.label} ↗</a>
        <a href="${REF.wikiSDC.url}" target="_blank" rel="noopener">${REF.wikiSDC.label} ↗</a>
        <a href="${REF.wikiEntSwap.url}" target="_blank" rel="noopener">${REF.wikiEntSwap.label} ↗</a>
      </div>
    `
  },
  {
    id: "cryptography",
    title: "Quantum & Post-Quantum Cryptography (Lattices, ML-KEM, ML-DSA)",
    tag: "Cryptography",
    html: `
      <h3>Part A — Physics-Based Security: QKD (BB84, E91, B92)</h3>
      <ul>
        <li><strong>BB84 (1984):</strong> Alice sends random bits in random Z/X bases (<code>|0⟩, |1⟩, |+⟩, |−⟩</code>). Any eavesdropper (Eve) introduces a detectable ~25% error rate (QBER) because of the No-Cloning Theorem!</li>
        <li><strong>E91 (1991):</strong> Uses entangled singlet pairs <code>|Ψ⁻⟩</code>. Eavesdropping destroys CHSH Bell violation (<code>|S|</code> drops below 2 from 2√2 ≈ 2.83).</li>
        <li><strong>B92 (1992):</strong> Uses just two non-orthogonal states (<code>|0⟩</code> and <code>|+⟩</code>).</li>
      </ul>
      <p>
        <button class="btn sm primary" data-load-preset="bb84_clean">▶ BB84 Clean</button>
        <button class="btn sm ghost" data-load-preset="bb84_eve">▶ BB84 Eve Caught!</button>
        <button class="btn sm ghost" data-load-preset="e91_qkd">▶ E91 QKD</button>
        <button class="btn sm ghost" data-load-preset="shor_period2">▶ Shor Period-2 Demo</button>
      </p>

      <h3>Part B — Why RSA &amp; ECC Break: Shor's Algorithm</h3>
      <p>Classical <strong>GNFS</strong> factoring takes sub-exponential time, while quantum <strong>Shor's Algorithm</strong> (1994) factors a <em>b</em>-bit integer in <strong>O(b³) polynomial time</strong> by turning factoring into period-finding of <code>f(x) = aˣ mod N</code>:</p>
      <div class="doc-callout"><strong>Numerical Example (N = 15, a = 7):</strong><br>
        <code>7⁰=1, 7¹=7, 7²=4, 7³=13, 7⁴=1</code> → period <strong>r = 4</strong> (even!).<br>
        <code>gcd(7² − 1, 15) = gcd(48, 15) = 3</code> &amp; <code>gcd(7² + 1, 15) = gcd(50, 15) = 5</code> → <strong>15 = 3 × 5</strong>!<br>
        <em>Harvest Now, Decrypt Later:</em> Resource estimates for RSA-2048 dropped from ~20M qubits (2019) to &lt;1M qubits in recent fault-tolerant designs.</div>

      <h3>Part C — Lattice Cryptography Foundations</h3>
      <ul>
        <li><strong>Lattice &amp; Two Bases:</strong> <code>L = { B·x : x ∈ ℤⁿ }</code>. A <strong>Good Basis B</strong> (short, orthogonal arrows = Private Key) easily snaps noisy points back to the closest dot; a <strong>Bad Basis C = B·U</strong> (unimodular, <code>det(U) = ±1</code> = Public Key) slices space into razor-thin parallelograms that trap attackers!</li>
        <li><strong>Minimum Distance λ₁ &amp; Successive Minima λᵢ:</strong> <code>λ₁ = min ||x||</code> (shortest non-zero vector). <code>λᵢ</code> is the smallest radius containing <em>i</em> linearly independent lattice vectors. Example: for basis <code>(2,0), (0,3)</code>, <code>λ₁ = 2</code> and <code>λ₂ = 3</code>. Safe decryption needs noise <code>||e|| &lt; λ₁ / 2</code>.</li>
        <li><strong>Ajtai's SIS One-Way Function (1996):</strong> <code>f_A(x) = A·x mod q</code>. Easy forward; finding short collisions <code>A·z ≡ 0 mod q</code> reduces to worst-case <strong>SIVP<sub>γ</sub> / GapSVP<sub>γ</sub></strong>!</li>
        <li><strong>Learning With Errors (LWE, Regev 2005):</strong> <code>b = A·s + e mod q</code>. Without error <code>e</code>, Gaussian elimination breaks it trivially. With discrete-Gaussian noise <code>ρ_σ(x) = exp(−πx²/σ²)</code> in 500–1,000+ dimensions (<code>3¹⁰⁰⁰−1</code> immediate neighbors!), both <strong>Search-LWE</strong> and <strong>Decision-LWE</strong> reduce to worst-case lattice problems!</li>
        <li><strong>3 Structure Types:</strong> Unstructured (<em>FrodoKEM</em>, 15KB+ keys) · Ideal/Ring (<em>NTRU, Falcon</em>, smallest) · <strong>Module Lattices</strong> (<em>ML-KEM, ML-DSA</em>, balanced NIST standards!).</li>
      </ul>

      <h3>Part D — NIST ML-KEM (FIPS 203) vs. ML-DSA (FIPS 204)</h3>
      <table class="doc-table">
        <tr><th>Feature</th><th>ML-KEM (FIPS 203)</th><th>ML-DSA (FIPS 204)</th></tr>
        <tr><td>Former Name</td><td>CRYSTALS-Kyber</td><td>CRYSTALS-Dilithium</td></tr>
        <tr><td>Goal</td><td>Confidentiality (Key Exchange / KEM)</td><td>Authentication &amp; Integrity (Signatures)</td></tr>
        <tr><td>Replaces</td><td>RSA Key Exchange, ECDH / X25519</td><td>RSA Signatures, ECDSA, EdDSA</td></tr>
        <tr><td>Hard Problem</td><td>Module-LWE</td><td>Module-LWE + Module-SIS (Fiat-Shamir w/ Aborts)</td></tr>
        <tr><td>Sizes (NIST L3)</td><td>1,184B pk · 1,088B ct</td><td>1,952B pk · 3,309B sig</td></tr>
        <tr><td>TLS 1.3 Role</td><td>Establishes AES-256-GCM session key</td><td>Signs server certificate &amp; handshake</td></tr>
        <tr><td>Non-Lattice Backup</td><td>HQC / FrodoKEM</td><td>SLH-DSA (FIPS 205, hash-based)</td></tr>
      </table>

      <h3>Part E — Post-Quantum TLS 1.3 HTTPS Handshake &amp; 2026 Status</h3>
      <ol>
        <li><strong>ClientHello:</strong> Browser sends ephemeral hybrid public key (<code>X25519</code> 32B + <code>ML-KEM-768</code> 1,184B).</li>
        <li><strong>Server Encapsulate &amp; Sign:</strong> Encapsulates shared secret (1,088B ciphertext) + signs transcript with <code>ML-DSA-65</code> private key (3,309B signature).</li>
        <li><strong>Verify &amp; Decapsulate:</strong> Browser verifies signature, decapsulates secret, and mixes both keys via HKDF into <strong>AES-256-GCM</strong> (quantum-safe against Grover!).</li>
      </ol>
      <p class="doc-callout"><strong>2026 Stress Tests:</strong> Cloudflare reports ~70% of browser traffic using hybrid PQ key exchange. While an AI-assisted researcher broke the unstandardized <em>HAWK</em> scheme and Anthropic published a quantum algorithm targeting certain structured lattices, independent review confirmed <strong>NIST ML-KEM and ML-DSA remain unbroken</strong> (falling far short even at 2¹⁰⁰⁰ quantum operations).</p>
      <div class="doc-links">
        <a href="${REF.wikiShor.url}" target="_blank" rel="noopener">${REF.wikiShor.label} ↗</a>
        <a href="${REF.nptelLatt1.url}" target="_blank" rel="noopener">${REF.nptelLatt1.label} ↗</a>
        <a href="${REF.nptelLatt2.url}" target="_blank" rel="noopener">${REF.nptelLatt2.label} ↗</a>
        <a href="${REF.nistPqc.url}" target="_blank" rel="noopener">${REF.nistPqc.label} ↗</a>
        <a href="${REF.arxivMinima.url}" target="_blank" rel="noopener">${REF.arxivMinima.label} ↗</a>
        <a href="${REF.mathworld.url}" target="_blank" rel="noopener">${REF.mathworld.label} ↗</a>
      </div>
    `
  },
  {
    id: "noise_scaling",
    title: "Noise, Decoherence & Hardware Scaling",
    tag: "Engineering",
    html: `
      <h3>Qubit Decoherence Timescales &amp; Error Mechanisms</h3>
      <div class="doc-formula">1 / T₂ = 1 / (2·T₁) + 1 / T_φ</div>
      <ul>
        <li><strong>T₁ (Amplitude Damping / Energy Relaxation):</strong> Decay of <code>|1⟩ → |0⟩</code> pulling Bloch vector to North Pole (<code>P₁(t) = P₁(0)·e^(−t/T₁)</code>).</li>
        <li><strong>T₂ (Phase Damping / Dephasing):</strong> Off-diagonal density matrix decay <code>ρ₀₁ → 0</code> shrinking Bloch vector toward Z-axis (driven by 1/f charge &amp; flux noise).</li>
        <li><strong>Depolarizing Channel:</strong> Replaces state with maximally mixed <code>I/2</code> with probability <em>p</em> (conservative surface-code threshold model).</li>
        <li><strong>Major Noise Sources:</strong> Magnetic fluctuations (&lt;1 nT w/ mu-metal), thermal microwave photons (4–8 GHz), oxide <strong>TLS defects</strong>, <strong>cosmic-ray muons</strong> (correlated quasiparticle bursts!), leakage to <code>|2⟩</code>, and residual ZZ crosstalk (~<code>n(n−1)/2</code> pairs!).</li>
      </ul>

      <h4>Layered Defense: Cooling, Shielding, Mitigation &amp; QEC</h4>
      <table class="doc-table">
        <tr><th>Layer</th><th>Technique</th><th>Impact / Spec</th></tr>
        <tr><td>Cooling</td><td>³He/⁴He Dilution Fridge (<code>50K → 4K → 800mK → 100mK → 15mK</code>)</td><td>~50,000× T₂ boost vs room temp</td></tr>
        <tr><td>Shielding</td><td>Mu-metal + Superconducting Al (&lt;1.2K Meissner) + 60–80 dB attenuators</td><td>&gt;100 dB EMI block, &lt;1 nT field</td></tr>
        <tr><td>Pulse Control</td><td>DRAG shaping + Dynamical Decoupling (Hahn Echo, CPMG, XY-4)</td><td>Cancels low-freq noise &amp; leakage</td></tr>
        <tr><td>Mitigation</td><td>Zero-Noise Extrapolation (ZNE) &amp; Probabilistic Error Cancellation</td><td>No extra qubits, higher shot cost</td></tr>
        <tr><td>Error Correction</td><td>Surface Code (<code>~1,000 phys/logical</code>) vs <strong>qLDPC</strong> (<code>10–30 phys/logical</code>!)</td><td>Logical error <code>p_L ∝ (p/p_th)^((d+1)/2)</code></td></tr>
      </table>

      <h4>Scaling Roadmaps &amp; Cryo-CMOS</h4>
      <ul>
        <li><strong>Control Bottleneck:</strong> Room-temp AWGs draw ~100W/ch; <strong>4K Cryo-CMOS</strong> targets &lt;1mW/ch, &gt;200 ch/U, &lt;2 ps jitter, and &lt;50 ns feedback latency (surface code needs &lt;500 ns!).</li>
        <li><strong>IBM:</strong> Heron (133q) → modular Quantum System Two targeting 100,000q &amp; qLDPC bivariate bicycle code (12 logical from 144 physical!).</li>
        <li><strong>Google:</strong> Willow (2024) demonstrated first <em>below-threshold</em> surface-code error suppression.</li>
        <li><strong>IonQ &amp; Quantinuum:</strong> Algorithmic Qubits (Quantinuum H2: 99.9% 2Q fidelity, 56 AQ) linked via photonic interconnects.</li>
      </ul>
      <p><button class="btn sm primary" data-load-preset="qec_bitflip">▶ Load 3-Qubit Bit-Flip QEC</button></p>
      <div class="doc-links">
        <a href="${REF.wikiQEC.url}" target="_blank" rel="noopener">${REF.wikiQEC.label} ↗</a>
        <a href="${REF.qsharpLib.url}" target="_blank" rel="noopener">${REF.qsharpLib.label} ↗</a>
      </div>
    `
  }
];
