/* Curated Deep-Dive Quantum Computing Interview Q&A Bank
   Each entry: { cat, diff, q, a, short, d? }
   cat: Fundamentals | Gates | Circuits | Interference | Scaling | Comms | Crypto | Lattices | Hardware | Noise | SDKs
   diff: Beginner | Intermediate | Advanced
*/

const CURATED_QA = [
  /* ==================== FUNDAMENTALS ==================== */
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What is the fundamental difference between a classical bit and a qubit?",
    a: "A classical bit occupies exactly one of two definite states (0 or 1). A qubit lives in a 2D complex Hilbert space and can exist in a linear combination (superposition) |ψ⟩ = α|0⟩ + β|1⟩ where α, β ∈ ℂ and |α|² + |β|² = 1.",
    short: "A qubit can exist in a normalized complex superposition α|0⟩ + β|1⟩"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What does the Born Rule state for a quantum measurement?",
    a: "The probability of measuring basis state |k⟩ from |ψ⟩ = Σ cₖ|k⟩ equals the squared magnitude of its complex amplitude: P(k) = |cₖ|². All probabilities are real, non-negative, and sum to 1.",
    short: "P(k) = |cₖ|², the squared magnitude of the amplitude"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "Why must |α|² + |β|² = 1 for every valid single-qubit state?",
    a: "It is the normalization condition ensuring total measurement probability equals 100%. Unitary quantum gates preserve vector length (U†U = I), maintaining normalization automatically.",
    short: "Total probability of all measurement outcomes must equal 100%"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What is Dirac (bra-ket) notation?",
    a: "A ket |ψ⟩ denotes a column vector representing a quantum state; its bra ⟨ψ| is its conjugate transpose (row vector). The inner product ⟨φ|ψ⟩ gives overlap amplitude, and |⟨φ|ψ⟩|² gives transition/measurement probability.",
    short: "Ket |ψ⟩ is a column vector; bra ⟨ψ| is its conjugate transpose row vector"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What does it mean for two quantum states |0⟩ and |1⟩ to be orthogonal?",
    a: "Their inner product is zero: ⟨0|1⟩ = 0. On the Bloch sphere they sit at opposite poles (180° apart), meaning a single ideal projective measurement distinguishes them with 100% certainty.",
    short: "⟨0|1⟩ = 0; they sit at opposite poles of the Bloch sphere"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "What is the difference between global phase and relative phase?",
    a: "Global phase multiplies the entire state by e^(iγ) and is completely unobservable in any measurement. Relative phase e^(iφ) between basis components (e.g. |0⟩ + e^(iφ)|1⟩) is physically real and determines constructive vs destructive interference.",
    short: "Global phase is unobservable; relative phase controls interference"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What is the polar angle θ and azimuthal angle φ on the Bloch sphere?",
    a: "In |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩, polar angle θ ∈ [0, π] sets the |0⟩ vs |1⟩ probability split (latitude), while azimuthal angle φ ∈ [0, 2π) sets the relative phase (longitude).",
    short: "θ controls |0⟩/|1⟩ probabilities; φ controls relative phase"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "What does a Bloch vector length |r| < 1 signify?",
    a: "The qubit is in a mixed state rather than a pure state — either because it is entangled with other qubits (reduced density matrix) or because of environmental decoherence. |r| = 0 is the maximally mixed state ρ = I/2.",
    short: "The qubit is in a mixed state due to entanglement or decoherence"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "State the No-Cloning Theorem and why it matters.",
    a: "No unitary operation can create an identical copy of an arbitrary unknown quantum state |ψ⟩ (i.e. U|ψ⟩|0⟩ ≠ |ψ⟩|ψ⟩ in general) because quantum evolution is linear. It underpins QKD eavesdropper detection and prevents classical-style optical signal amplification.",
    short: "Linearity of quantum mechanics forbids copying an unknown quantum state"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "Why must every quantum gate (except measurement and reset) be unitary?",
    a: "A matrix U is unitary iff U†U = UU† = I. Unitarity guarantees probability conservation (norm preservation) and strict reversibility (every gate has an exact inverse U⁻¹ = U†), matching closed-system Schrödinger evolution.",
    short: "U†U = I ensures probability conservation and reversibility"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "How does the time-dependent Schrödinger equation connect to quantum gates?",
    a: "iℏ ∂|ψ⟩/∂t = Ĥ|ψ⟩ yields continuous unitary evolution U(t) = e^(−iĤt/ℏ). Quantum gates are discrete slices of this Hamiltonian evolution driven by shaped microwave or laser pulses.",
    short: "Gates implement discrete unitary solutions U(t) = e^(−iĤt/ℏ)"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What happens during projective measurement collapse?",
    a: "Measuring a superposition α|0⟩ + β|1⟩ in the computational basis projects the state irreversibly onto |0⟩ (prob |α|²) or |1⟩ (prob |β|²). Subsequent identical measurements return the same result, and prior phase information is lost.",
    short: "It irreversibly projects the superposition onto one basis state"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "What is the Deferred Measurement Principle?",
    a: "Mid-circuit measurements followed by classically controlled operations can always be replaced by coherent quantum-controlled gates and moving all measurements to the end of the circuit without changing output probabilities.",
    short: "Measurements with classical feedback can be pushed to the end of a circuit"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "How do the Copenhagen and Many-Worlds interpretations differ practically?",
    a: "Copenhagen treats collapse as a transition from quantum superposition to a single classical outcome; Many-Worlds assumes universal unitary branching with no collapse. Their mathematical predictions for every experiment are identical.",
    short: "They disagree on collapse philosophy but predict identical measurement probabilities"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "Why is it wrong to say a quantum computer 'tries all 2ⁿ answers at once and reads them all'?",
    a: "Although a register holds a superposition of 2ⁿ basis states, a single measurement returns only ONE n-bit outcome sampled probabilistically. Useful algorithms rely on phase encoding and interference to amplify correct answers before measuring.",
    short: "Measurement returns only one outcome; speedup requires interference"
  },
  {
    cat: "Fundamentals", diff: "Advanced",
    q: "What is a density matrix ρ and when is it required over a statevector |ψ⟩?",
    a: "ρ = Σ pᵢ |ψᵢ⟩⟨ψᵢ| represents both pure states (Tr(ρ²) = 1) and statistical mixtures (Tr(ρ²) < 1). It is required for open quantum systems undergoing decoherence and for describing subsystems of entangled states (reduced density matrix).",
    short: "It describes mixed states, open noisy systems, and entangled subsystems"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "How do you measure a qubit in the X-basis {|+⟩, |−⟩} using standard Z-basis hardware?",
    a: "Apply a Hadamard gate H immediately before the Z-basis measurement M. H maps |+⟩ → |0⟩ and |−⟩ → |1⟩.",
    short: "Apply H before a standard Z-basis measurement"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "How do you measure a qubit in the Y-basis {|i⟩, |−i⟩}?",
    a: "Apply S† followed by H, then measure in the Z-basis. S† rotates |i⟩ → |+⟩ and |−i⟩ → |−⟩; H then maps them to |0⟩ and |1⟩.",
    short: "Apply S† then H before measuring in the Z-basis"
  },
  {
    cat: "Fundamentals", diff: "Advanced",
    q: "What is the Pauli group and why are Clifford gates classically simulable?",
    a: "By the Gottesman–Knill theorem, circuits built solely from Clifford gates {H, S, CNOT} plus Pauli measurements can be simulated in polynomial time on a classical computer using the stabilizer formalism. Adding a non-Clifford gate like T enables universal quantum advantage.",
    short: "Gottesman–Knill theorem: {H, S, CNOT} circuits are classically simulable"
  },
  {
    cat: "Fundamentals", diff: "Advanced",
    q: "What does the Solovay–Kitaev theorem guarantee?",
    a: "Any single-qubit unitary gate can be approximated to accuracy ε using only O(log^c(1/ε)) gates from a finite universal gate set such as {H, T, S}.",
    short: "Finite universal sets like {H, T} approximate any 1Q gate with polylog overhead"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "Explain the difference between a Hermitian operator and a Unitary operator.",
    a: "Hermitian operators (O = O†) have real eigenvalues and represent physical observables (energy, spin, measurement). Unitary operators (U†U = I) have unit-magnitude complex eigenvalues e^(iθ) and represent reversible time evolution / quantum gates.",
    short: "Hermitian = observables (real eigenvalues); Unitary = gates (reversible evolution)"
  },
  {
    cat: "Fundamentals", diff: "Beginner",
    q: "What is the difference between MSB-first and LSB-first bitstring ordering?",
    a: "Textbook, Cirq, and Q# usually write |q₀ q₁ … qₙ₋₁⟩ (MSB-first, q₀ on the left). Qiskit prints measurement bitstrings little-endian |qₙ₋₁ … q₁ q₀⟩ (LSB-first, q₀ on the right).",
    short: "Qiskit reverses bitstring display (q₀ on right); Cirq/Q# keep q₀ on left"
  },
  {
    cat: "Fundamentals", diff: "Advanced",
    q: "What is the relation between expectation value ⟨O⟩ and measurements?",
    a: "⟨O⟩ = ⟨ψ|O|ψ⟩ = Tr(ρO) equals the weighted average of eigenvalue outcomes over many repeated shots of the same circuit (essential in VQE and QAOA).",
    short: "The statistical mean of observable eigenvalues over repeated shots"
  },
  {
    cat: "Fundamentals", diff: "Intermediate",
    q: "What is the difference between complexity classes BPP and BQP?",
    a: "BPP is the class of decision problems solvable efficiently by a classical probabilistic computer with bounded error; BQP is the quantum analogue. BPP ⊆ BQP is known, while BPP = BQP remains an open problem (factoring is in BQP but not known to be in BPP).",
    short: "BPP = efficient classical probabilistic; BQP = efficient quantum bounded-error"
  },

  /* ==================== INTERFERENCE & PHASE ==================== */
  {
    cat: "Interference", diff: "Beginner",
    q: "What is the interference term in the Born rule for two paths Ψ = α|ψ₁⟩ + β|ψ₂⟩?",
    a: "P = |α + β|² = |α|² + |β|² + 2·Re(α*β). The term 2·Re(α*β) is the interference term: positive for constructive reinforcement, negative for destructive cancellation, zero for classical probability.",
    short: "2·Re(α*β)"
  },
  {
    cat: "Interference", diff: "Beginner",
    q: "Why do |+⟩ and |−⟩ give identical 50/50 measurements in the Z-basis yet behave differently in circuits?",
    a: "They differ by a 180° relative phase between |0⟩ and |1⟩. Squaring amplitudes in Z-basis removes the sign, but a subsequent H gate interferes the components so H|+⟩ = |0⟩ (100%) and H|−⟩ = |1⟩ (100%).",
    short: "They differ by 180° relative phase, which H turns into |0⟩ vs |1⟩"
  },
  {
    cat: "Interference", diff: "Beginner",
    q: "What happens when you apply H → H vs H → Z → H to |0⟩?",
    a: "H·H|0⟩ = |0⟩ (constructive interference at |0⟩, destructive at |1⟩). H·Z·H|0⟩ = |1⟩ because Z flips the phase of |1⟩ inside |+⟩, reversing the interference outcome.",
    short: "H·H gives |0⟩ (100%); H·Z·H gives |1⟩ (100%)"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "Explain the Grover diffusion operator 'inversion about the mean'.",
    a: "It reflects every amplitude across their average ā: a_new = 2ā − a_old. After the oracle flips the marked state's sign (lowering ā slightly), unmarked states drop toward 0 while the marked state jumps sharply upward.",
    short: "It transforms every amplitude as a_new = 2ā − a_old"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "If 2-qubit Grover marks |11⟩, why is the success probability 100% after just 1 iteration?",
    a: "With N = 4, initial amplitudes are +0.5; after flipping |11⟩ to −0.5, ā = 0.25. Inversion gives 2(0.25)−0.5 = 0 for unmarked states and 2(0.25)−(−0.5) = 1.0 for |11⟩ — exact 100% probability.",
    short: "ā = 0.25, so 2ā − (−0.5) = 1.0 and 2ā − 0.5 = 0"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "What happens if you run TOO MANY Grover iterations?",
    a: "Grover performs a fixed geometric rotation in the 2D subspace spanned by marked and unmarked states. Running past the optimal count k ≈ (π/4)√N over-rotates the state vector past the marked state and lowers success probability!",
    short: "The state over-rotates past the target and probability decreases"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "What is Phase Kickback?",
    a: "When a target qubit is prepared in an eigenstate of the controlled unitary (e.g. |−⟩ for X, eigenvalue −1), applying the controlled gate kicks that eigenvalue phase back onto the |1⟩ branch of the control qubit without changing the target.",
    short: "An eigenstate target transfers its eigenvalue phase back onto the control qubit"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "How does doubling n in-phase paths affect probability vs classical addition?",
    a: "Classically, n equal probability contributions scale as n·|a|². Quantumly, n in-phase amplitudes add first then square: P = |n·a|² = n²|a|² — quadratic probability reinforcement!",
    short: "Amplitude adds as n, so probability grows as n²"
  },
  {
    cat: "Interference", diff: "Beginner",
    q: "Why does classical probability theory fail to exhibit destructive interference?",
    a: "Classical probabilities are strictly non-negative real numbers in [0, 1]. Adding more pathways can only increase or preserve an outcome's probability — paths can never cancel to zero.",
    short: "Classical probabilities are non-negative and cannot cancel each other"
  },
  {
    cat: "Interference", diff: "Intermediate",
    q: "Why is constructing the Grover oracle often the hardest part of using Grover's algorithm?",
    a: "Grover assumes an efficient reversible quantum circuit that recognizes valid solutions and flips their phase without knowing them beforehand. Real-world constraints (SAT, cryptography) must compile efficiently into reversible gates with low depth and T-count.",
    short: "Building a low-depth reversible recognizer circuit for real problems is challenging"
  },

  /* ==================== GATES & IDENTITIES ==================== */
  {
    cat: "Gates", diff: "Beginner",
    q: "How do you construct a SWAP gate using only CNOT (CX) gates?",
    a: "Apply three alternating CNOTs: CX(q0, q1), then CX(q1, q0), then CX(q0, q1). On superconducting processors lacking native SWAP, every routing SWAP incurs this 3-CNOT error and depth cost.",
    short: "CX(0,1) · CX(1,0) · CX(0,1)"
  },
  {
    cat: "Gates", diff: "Beginner",
    q: "How do you turn a CNOT (CX) gate into a Controlled-Z (CZ) gate?",
    a: "Wrap the target wire of CNOT with Hadamard gates: CZ = H(target) · CX · H(target), because H·X·H = Z.",
    short: "Apply H before and after the target qubit of CX"
  },
  {
    cat: "Gates", diff: "Beginner",
    q: "Why is the CZ gate symmetric while CNOT is directional?",
    a: "CZ flips phase strictly on |11⟩ (diag(1, 1, 1, −1)), so swapping control and target leaves the matrix identical. CNOT flips the target only when control is |1⟩, which distinguishes the two wires.",
    short: "CZ only modifies |11⟩, so swapping control and target leaves it unchanged"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "Why are Z, S, and T gates essentially 'free' on superconducting quantum processors?",
    a: "They are implemented as 'virtual Z gates' — software updates to the phase reference frame of subsequent microwave pulses — taking zero physical duration and contributing ~0% gate error.",
    short: "They are virtual software phase-frame shifts with zero duration and error"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "Why is the T-count of a quantum circuit such an important metric for fault tolerance?",
    a: "Clifford gates {H, S, CNOT} execute cheaply and transversally in many error-correcting codes, while non-Clifford T gates require resource-heavy 'magic state distillation'. Minimizing T-count dominates fault-tolerant hardware overhead.",
    short: "Non-Clifford T gates require expensive magic state distillation in QEC"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "What is the relationship between √SWAP and SWAP?",
    a: "(√SWAP)² = SWAP. A single √SWAP pulse creates maximal entanglement between |10⟩ and |01⟩; two consecutive √SWAP pulses completely swap the two qubits. It is the native gate of silicon quantum dots.",
    short: "Applying √SWAP twice equals a full SWAP gate"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "How many CNOT and T gates are required to decompose a Toffoli (CCX) gate exactly?",
    a: "6 CNOT gates and 7 T/T† gates (plus H and S Clifford gates).",
    short: "6 CNOT gates and 7 T/T† gates"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "Which gate is native to IBM Eagle/Heron, Google Sycamore/Willow, and IonQ respectively?",
    a: "IBM Eagle/Heron uses ECR (Echoed Cross-Resonance) and fractional RZZ; Google Sycamore/Willow uses CZ / √iSWAP; IonQ and Quantinuum trapped-ion systems use Mølmer–Sørensen (RXX / ZZ).",
    short: "IBM: ECR/RZZ; Google: CZ/iSWAP; IonQ/Quantinuum: Mølmer–Sørensen (RXX)"
  },
  {
    cat: "Gates", diff: "Beginner",
    q: "What does the Pauli-X gate equal in terms of H and Z?",
    a: "X = H · Z · H (and symmetrically Z = H · X · H). Changing basis with H swaps bit-flips and phase-flips.",
    short: "X = H · Z · H"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "What is a universal quantum gate set? Give two examples.",
    a: "A gate set capable of approximating any n-qubit unitary arbitrarily closely. Examples: (1) {H, T, CNOT} (discrete fault-tolerant), (2) {RX, RY, RZ, CNOT} (continuous NISQ), (3) {1Q gates, √SWAP} (quantum dots).",
    short: "{H, T, CNOT} or any arbitrary 1Q rotations plus an entangling 2Q gate"
  },
  {
    cat: "Gates", diff: "Beginner",
    q: "What is the key difference between CP(λ) and CRZ(θ)?",
    a: "CP(λ) = diag(1, 1, 1, e^(iλ)) shifts ONLY |11⟩ (leaving |10⟩ untouched). CRZ(θ) = diag(1, 1, e^(−iθ/2), e^(+iθ/2)) shifts both |10⟩ and |11⟩ oppositely.",
    short: "CP(λ) shifts only |11⟩; CRZ(θ) shifts |10⟩ and |11⟩ oppositely"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "Why does the DCX gate use only 2 CNOTs instead of 3?",
    a: "DCX = CX(0,1) · CX(1,0) omits the third CNOT of a full SWAP. It is not a pure swap (it leaves an extra entanglement/permutation action), making it locally equivalent to iSWAP.",
    short: "It is CX(0,1)·CX(1,0), omitting SWAP's third CNOT"
  },
  {
    cat: "Gates", diff: "Intermediate",
    q: "What is the classical analogue of the Toffoli (CCX) and Fredkin (CSWAP) gates?",
    a: "Toffoli implements a reversible AND/NAND gate (flips target iff both controls are 1). Fredkin implements a reversible controlled-swap / multiplexer conserving the count of 1s (Hamming weight).",
    short: "Toffoli = reversible AND/NAND; Fredkin = reversible controlled swap"
  },

  /* ==================== CIRCUITS & ALGORITHMS ==================== */
  {
    cat: "Circuits", diff: "Beginner",
    q: "What distinguishes a quantum circuit's 'depth' from its 'gate count'?",
    a: "Gate count is the total number of gates. Depth is the length of the longest sequential dependency path (parallel layers executed one after another) — depth directly determines decoherence exposure!",
    short: "Depth is the number of sequential parallel time layers (critical path)"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "Compare the Deutsch–Jozsa algorithm's query complexity vs classical deterministic algorithms.",
    a: "To distinguish a constant from a balanced Boolean function on n bits deterministically requires 2^(n−1) + 1 queries classically, but only 1 oracle query with Deutsch–Jozsa.",
    short: "1 quantum query vs 2^(n−1) + 1 classical deterministic queries"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "How does Bernstein–Vazirani recover a hidden n-bit string s?",
    a: "Prepare n query qubits in |+⟩⊗n and ancilla in |−⟩. The oracle f(x) = s·x mod 2 kicks back (−1)^(s·x) phase onto the query register. Final Hadamard gates interfere the amplitudes so the measurement reads s directly in 1 query (vs n classically).",
    short: "Phase kickback + final Hadamards reveal all n bits of s in 1 query"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "What is the gate complexity of the Quantum Fourier Transform (QFT) vs Classical FFT?",
    a: "QFT acts on 2ⁿ amplitudes using only O(n²) gates, compared to O(n·2ⁿ) operations for the classical Fast Fourier Transform (FFT). However, reading out all 2ⁿ Fourier amplitudes still cannot be done directly.",
    short: "QFT uses O(n²) gates vs O(n·2ⁿ) operations for classical FFT"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "What does the Quantum Swap Test compute?",
    a: "Given two unknown states |ψ⟩ and |φ⟩, a CSWAP conditioned on a |+⟩ ancilla measures P(ancilla = 0) = (1 + |⟨ψ|φ⟩|²)/2. Identical states give P(0) = 100%; orthogonal states give P(0) = 50%.",
    short: "State overlap |⟨ψ|φ⟩|² via P(0) = (1 + |⟨ψ|φ⟩|²)/2"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "What is Quantum Volume (QV) and Error Per Layered Gate (EPLG)?",
    a: "Quantum Volume (QV = 2^m) combines qubit count, connectivity, gate fidelity, and coherence into one benchmark for square random circuits. EPLG measures average error accumulated across a full layer of parallel 2-qubit gates, enabling fair cross-chip comparison.",
    short: "QV folds width/depth/fidelity into 2^m; EPLG tracks error per 2Q layer"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "Why do near-term algorithms like VQE and QAOA use hybrid quantum-classical loops?",
    a: "Current NISQ processors have limited depth before decoherence ruins results. A shallow parameterized quantum circuit evaluates an expectation value/cost, while a classical optimizer updates angles θ iteratively.",
    short: "Short parameterized circuits stay within coherence limits while classical optimizers tune θ"
  },
  {
    cat: "Circuits", diff: "Intermediate",
    q: "How many queries does Grover's algorithm need to search an unsorted database of N = 2⁶⁴ items?",
    a: "Classically ~2⁶⁴ (~1.8×10¹⁹) queries; Grover needs only ~√(2⁶⁴) = 2³² (~4.3 billion) queries — a provably optimal quadratic speedup, which motivates upgrading AES-128 to AES-256.",
    short: "Roughly 2³² (~4.3 billion) queries instead of 2⁶⁴"
  },
  {
    cat: "Circuits", diff: "Advanced",
    q: "Why does FeMoco (nitrogenase enzyme active site) serve as a benchmark for quantum chemistry advantage?",
    a: "FeMoco's ground state is a strongly correlated entangled mixture of many electron configurations that exhausts classical simulation; accurate fault-tolerant simulation is estimated around ~200 logical qubits.",
    short: "Its strongly entangled electrons exceed classical simulation (~200 logical qubits)"
  },

  /* ==================== MULTI-QUBIT & SCALING ==================== */
  {
    cat: "Scaling", diff: "Beginner",
    q: "How many complex amplitudes are needed to describe an n-qubit pure state?",
    a: "2ⁿ complex amplitudes (each requiring 16 bytes in double precision). At 30 qubits that is ~16–32 GB; at 50 qubits it exceeds ~16–32 PB of RAM — beyond any single supercomputer.",
    short: "2ⁿ complex amplitudes"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "How many real-valued independent parameters describe a pure n-qubit state?",
    a: "2(2ⁿ − 1) = 2ⁿ⁺¹ − 2 real parameters, after subtracting the normalization constraint and unobservable global phase. Compare that to only 2n parameters for n separable (unentangled) qubits!",
    short: "2(2ⁿ − 1) real parameters"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "Why is full quantum state tomography impractical beyond ~10 qubits?",
    a: "Reconstructing an arbitrary n-qubit density matrix requires 4ⁿ − 1 independent measurement settings (over 1 million for just 10 qubits). Scalable methods like randomized benchmarking and cross-entropy benchmarking are used instead.",
    short: "It requires 4ⁿ − 1 measurement settings, which scales exponentially"
  },
  {
    cat: "Scaling", diff: "Beginner",
    q: "What are the four maximally entangled Bell states?",
    a: "|Φ⁺⟩=(|00⟩+|11⟩)/√2, |Φ⁻⟩=(|00⟩−|11⟩)/√2, |Ψ⁺⟩=(|01⟩+|10⟩)/√2, and |Ψ⁻⟩=(|01⟩−|10⟩)/√2 (the antisymmetric spin singlet). Together they form an orthonormal basis for 2-qubit space.",
    short: "|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, and |Ψ⁻⟩"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "What does the CHSH inequality prove, and what is its classical vs quantum bound?",
    a: "CHSH bounds any local hidden-variable theory to |S| ≤ 2, where S = ⟨AB⟩ + ⟨AB'⟩ + ⟨A'B⟩ − ⟨A'B'⟩. Entangled quantum states violate it up to Tsirelson's bound 2√2 ≈ 2.83 (confirmed in loophole-free tests at >15σ).",
    short: "Classical bound ≤ 2; quantum reaches 2√2 ≈ 2.83"
  },
  {
    cat: "Scaling", diff: "Beginner",
    q: "Why can't entangled qubits be used to transmit information faster than light?",
    a: "Measuring one half of a Bell pair yields a completely random 0 or 1 (50/50). The correlation only becomes visible after comparing results via a conventional classical communication channel limited by the speed of light.",
    short: "Individual outcomes are locally random; comparing results needs classical communication"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "What is the key difference between a 3-qubit GHZ state and a W state?",
    a: "GHZ = (|000⟩+|111⟩)/√2 loses ALL entanglement if one qubit is traced out/lost. W = (|001⟩+|010⟩+|100⟩)/√3 retains bipartite entanglement even when one qubit is lost.",
    short: "Tracing out 1 qubit destroys GHZ entanglement, whereas W remains entangled"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "Why do large superconducting chips use sparse topologies (like heavy-hex) instead of all-to-all connectivity?",
    a: "All-to-all coupling requires n(n−1)/2 couplers (~500,000 pairs for 1,000 qubits!), exploding crosstalk, frequency crowding, and wiring heat load. Sparse heavy-hex minimizes unwanted ZZ collisions at the cost of extra routing SWAPs.",
    short: "All-to-all needs n(n−1)/2 couplers, causing severe crosstalk and frequency crowding"
  },
  {
    cat: "Scaling", diff: "Advanced",
    q: "What is 'frequency crowding' in superconducting qubit chips?",
    a: "Each transmon must occupy a unique frequency within roughly a 4–8 GHz band. Packing 1,000 qubits leaves only ~4 MHz average spacing — causing spectral collisions and unwanted residual ZZ coupling between neighbors.",
    short: "Too many qubits share the 4–8 GHz band, leaving ~4 MHz spacing and causing crosstalk"
  },
  {
    cat: "Scaling", diff: "Intermediate",
    q: "How does Cryo-CMOS at 4 K solve the quantum wiring bottleneck?",
    a: "Each superconducting qubit needs 3–5 coax lines from room temperature (~100 W/ch). Moving multiplexing and waveform control to 4 K Cryo-CMOS chips targets <1 mW/ch, >200 ch/U, <2 ps jitter, and <50 ns feedback latency — cutting cable count by ~100×.",
    short: "Moving control electronics to 4 K cuts cables ~100× and targets <1 mW/channel"
  },
  {
    cat: "Scaling", diff: "Advanced",
    q: "What is the physical-to-logical qubit overhead advantage of qLDPC codes vs Surface Codes?",
    a: "Surface codes require ~1,000 physical qubits per logical qubit at ~0.1% gate error. Quantum LDPC codes (e.g. IBM's bivariate bicycle code: 12 logical from 144 physical) cut overhead to ~10–30 physical qubits per logical qubit — a 30–100× improvement!",
    short: "qLDPC needs ~10–30 physical/logical vs ~1,000 for surface codes"
  },

  /* ==================== QUANTUM COMMUNICATIONS ==================== */
  {
    cat: "Comms", diff: "Beginner",
    q: "What resources are required to teleport 1 unknown qubit state |ψ⟩?",
    a: "1 pre-shared maximally entangled Bell pair (|Φ⁺⟩) plus 2 classical bits sent from Alice to Bob (telling Bob which of I, X, Z, or ZX to apply). The original state at Alice's end is destroyed.",
    short: "1 shared Bell pair and 2 classical bits"
  },
  {
    cat: "Comms", diff: "Beginner",
    q: "List Bob's four Pauli correction gates in Quantum Teleportation for Alice's outcomes (00, 01, 10, 11).",
    a: "00 → I (no change), 01 → X (bit flip), 10 → Z (phase flip), 11 → ZX (both bit and phase flip). Each outcome happens with exact 25% probability.",
    short: "00→I, 01→X, 10→Z, 11→ZX"
  },
  {
    cat: "Comms", diff: "Beginner",
    q: "How does Superdense Coding achieve 2 classical bits per transmitted qubit?",
    a: "Alice and Bob pre-share |Φ⁺⟩. Alice applies one of four local operators (I→00, X→01, Z→10, XZ→11) to her half and sends just 1 qubit to Bob. Bob runs CX + H to distinguish all 4 orthogonal Bell states with 100% certainty.",
    short: "Alice maps 00/01/10/11 to I/X/Z/XZ on a shared Bell pair and sends 1 qubit"
  },
  {
    cat: "Comms", diff: "Intermediate",
    q: "What is Entanglement Swapping and why is it essential for Quantum Repeaters?",
    a: "Given two independent Bell pairs (A, R1) and (R2, B), performing a Bell-state measurement on (R1, R2) projects A and B into an entangled Bell pair — even though A and B never interacted! Chaining swaps overcomes ~0.2 dB/km fiber loss without cloning qubits.",
    short: "Bell measurement on middle nodes entangles remote end nodes without direct interaction"
  },
  {
    cat: "Comms", diff: "Beginner",
    q: "Why are photons ideal for quantum communication rather than superconducting qubits?",
    a: "Photons are massless and uncharged, resist thermal/magnetic noise, travel at light speed in standard 1550 nm fiber (~0.2 dB/km loss) or free space/satellites (Micius >1,200 km) at room temperature without dilution refrigerators.",
    short: "Uncharged, room-temperature propagation over fiber and satellite links"
  },
  {
    cat: "Comms", diff: "Intermediate",
    q: "Name four optical encoding methods for photonic qubits.",
    a: "1) Polarization (H/V), 2) Path (dual-rail waveguides on photonic chips), 3) Time-Bin (early/late arrival — resilient in long fiber), and 4) Orbital Angular Momentum (OAM — enables higher-dimensional qudits).",
    short: "Polarization, path, time-bin, and orbital angular momentum (OAM)"
  },
  {
    cat: "Comms", diff: "Intermediate",
    q: "Why can't classical optical amplifiers (EDFAs) be placed along quantum fiber links?",
    a: "Amplification copies the optical signal, which violates the No-Cloning Theorem and injects spontaneous-emission noise photons that destroy entanglement and superposition.",
    short: "Signal amplification violates the No-Cloning Theorem and destroys quantum coherence"
  },
  {
    cat: "Comms", diff: "Intermediate",
    q: "Why did China's Micius satellite outperform ground fiber for 1,200 km QKD?",
    a: "Above ~30 km altitude, vacuum propagation has virtually zero scattering/absorption loss compared to exponential fiber attenuation (~0.2 dB/km, where 1,200 km would lose 240 dB = 10⁻²⁴ transmission!).",
    short: "Above the atmosphere, photon loss drops sharply compared to exponential fiber loss"
  },
  {
    cat: "Comms", diff: "Intermediate",
    q: "What is Blind Quantum Computing?",
    a: "A quantum network protocol letting a client with minimal photonic hardware run a secret quantum computation on a remote quantum server without the server learning the input data, circuit algorithm, or output.",
    short: "Running computations on a remote quantum server while keeping inputs and algorithm secret"
  },

  /* ==================== QKD & CRYPTOGRAPHY ==================== */
  {
    cat: "Crypto", diff: "Beginner",
    q: "How does the BB84 QKD protocol detect an eavesdropper (Eve)?",
    a: "Alice sends random bits encoded in random Z or X bases. If Eve intercepts and measures in a random basis, she guesses wrong 50% of the time and re-sends a disturbed state that disagrees with Bob 50% of the time on matching bases — introducing ~25% QBER!",
    short: "Intercept-resend creates ~25% bit error rate (QBER) on matching bases"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "How does E91 QKD differ from BB84?",
    a: "BB84 prepares and sends single qubits; E91 distributes entangled singlet pairs |Ψ⁻⟩ from a central source. Eavesdropping breaks the CHSH Bell inequality violation (dropping |S| from 2√2 ≈ 2.83 below 2), providing device-independent-style tamper detection.",
    short: "E91 uses entangled Bell pairs and checks CHSH inequality violation"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "How does B92 differ from BB84?",
    a: "B92 uses only two non-orthogonal states (e.g. |0⟩ for bit 0 and |+⟩ for bit 1) instead of four. Bob can conclusively identify a bit only on unambiguous measurement clicks where the opposite state has zero probability.",
    short: "It uses only two non-orthogonal states (|0⟩ and |+⟩) instead of four"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "What mathematical problems do RSA and ECC rely on, and which quantum algorithm breaks both?",
    a: "RSA relies on integer factorization (N = p·q); ECC relies on the elliptic-curve discrete logarithm problem. Shor's Algorithm solves both in polynomial time O(b³) by reducing them to period finding via the Quantum Fourier Transform.",
    short: "RSA: factoring; ECC: discrete log — Shor's algorithm breaks both in polynomial time"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "Trace Shor's algorithm classically once period r = 4 is found for N = 15, a = 7.",
    a: "7⁰..7⁴ mod 15 = 1, 7, 4, 13, 1 → period r = 4 (even). Compute gcd(7²−1, 15) = gcd(48, 15) = 3 and gcd(7²+1, 15) = gcd(50, 15) = 5 → factors are 3 × 5 = 15.",
    short: "gcd(48, 15) = 3 and gcd(50, 15) = 5"
  },
  {
    cat: "Crypto", diff: "Beginner",
    q: "What is the 'Harvest Now, Decrypt Later' threat?",
    a: "Adversaries record encrypted HTTPS/VPN traffic today and store it until fault-tolerant quantum computers mature enough to run Shor's algorithm and retroactively decrypt the long-lived secrets.",
    short: "Storing today's encrypted traffic to decrypt once quantum computers break RSA/ECC"
  },
  {
    cat: "Crypto", diff: "Beginner",
    q: "Why does AES-256 remain safe against quantum computers while RSA-2048 does not?",
    a: "Shor's algorithm provides NO exponential speedup against symmetric block ciphers. Grover's search gives only a quadratic speedup, reducing AES-256's effective security to ~128 bits — still completely infeasible to brute-force.",
    short: "Grover only halves effective symmetric key length, leaving AES-256 at ~128-bit security"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "What is the classical vs quantum time complexity for factoring a b-bit integer N?",
    a: "Classical GNFS runs in sub-exponential time O(exp(c·b^(1/3)(ln b)^(2/3))). Shor's quantum algorithm runs in polynomial time O(b³) (or Õ(b²) with fast multiplication).",
    short: "Classical GNFS: sub-exponential; Shor: polynomial O(b³)"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "What does the 3-party GHZ Quantum Secret Sharing protocol guarantee?",
    a: "Measuring a 3-qubit GHZ state in the X-basis produces only even-parity bitstrings (000, 011, 101, 110), so Alice's secret equals Bob ⊕ Charlie. Neither collaborator alone gains any information about Alice's bit.",
    short: "Only even-parity strings occur, so Alice's bit equals Bob XOR Charlie"
  },
  {
    cat: "Crypto", diff: "Intermediate",
    q: "Why do current quantum computers NOT yet threaten RSA-2048?",
    a: "Cracking RSA-2048 requires fault-tolerant logical qubits and millions of error-corrected gate operations (estimates range from under 1M to 20M physical qubits). Today's noisy hardware has only factored toy numbers like 15 and 21.",
    short: "Today's noisy chips lack fault-tolerant logical qubit counts and gate fidelity"
  },

  /* ==================== LATTICES / POST-QUANTUM CRYPTO ==================== */
  {
    cat: "Lattices", diff: "Beginner",
    q: "What is a mathematical lattice in post-quantum cryptography?",
    a: "An infinite discrete grid of points generated by all integer combinations of linearly independent basis vectors: L = { B·x : x ∈ ℤⁿ }. Post-quantum crypto uses lattices in ~500–1,000+ dimensions.",
    short: "All integer linear combinations of basis vectors: L = {B·x : x ∈ ℤⁿ}"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "How do a 'Good Basis' and a 'Bad Basis' relate to private and public keys?",
    a: "A Good Basis B has short, nearly orthogonal vectors (Private Key), making rounding to the closest lattice dot easy. A Bad Basis C = B·U (where U is unimodular, det(U)=±1) spans the exact same grid with long skewed vectors (Public Key) that foil rounding attacks.",
    short: "Good = short orthogonal (private key); Bad = skewed unimodular transform (public key)"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "Define Minimum Distance (λ₁) and Successive Minima (λᵢ) of a lattice.",
    a: "λ₁ is the length of the shortest non-zero lattice vector. λᵢ is the smallest ball radius centered at the origin containing at least i linearly independent lattice vectors (note: multiples like (2,0) and (4,0) only span 1 dimension!).",
    short: "λ₁ = shortest nonzero vector; λᵢ = smallest radius spanning i independent directions"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "How large can the encryption error ||e|| be to guarantee unique closest-dot decryption?",
    a: "The error norm must remain strictly smaller than half the minimum distance: ||e|| < λ₁ / 2. Beyond that, a noisy point crosses into a neighboring Voronoi cell and decodes to the wrong lattice dot.",
    short: "Strictly less than λ₁ / 2"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "What is Ajtai's SIS (Short Integer Solution) problem and what primitive does it build?",
    a: "Given random A ∈ ℤ_q^(n×m), compute f_A(x) = A·x mod q for short x ∈ {0,1}ᵐ. Finding a short non-zero vector z with A·z ≡ 0 mod q reduces to worst-case SIVP/GapSVP. It builds collision-resistant hashes and signatures like ML-DSA.",
    short: "Finding short z with A·z ≡ 0 mod q; powers lattice hash functions and ML-DSA"
  },
  {
    cat: "Lattices", diff: "Beginner",
    q: "Write the Learning With Errors (LWE) equation and explain why error e is essential.",
    a: "b = A·s + e (mod q). Without error e, Gaussian elimination solves for the secret s instantly in polynomial time. Small random noise e causes errors to snowball during row reduction, making recovery computationally infeasible.",
    short: "b = A·s + e (mod q); without e, Gaussian elimination breaks it easily"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "Explain the difference between Search-LWE and Decision-LWE.",
    a: "Search-LWE asks an attacker to recover the secret vector s from noisy samples (aᵢ, bᵢ). Decision-LWE asks to distinguish LWE samples from purely uniform random noise — proving IND-CPA ciphertext indistinguishability for PKE and FHE. They are polynomially equivalent for prime q.",
    short: "Search recovers s; Decision distinguishes LWE samples from uniform randomness"
  },
  {
    cat: "Lattices", diff: "Advanced",
    q: "Why does LWE use a Discrete Gaussian error distribution (or Centered Binomial approximation)?",
    a: "Discrete Gaussian ρ_σ(x) = exp(−πx²/σ²) clusters errors near 0 so decryption stays within ±q/4 while preserving symmetries for Regev's worst-case lattice reduction. ML-KEM approximates it with a fast Centered Binomial Distribution.",
    short: "Keeps errors small for decryption while enabling worst-case hardness reductions"
  },
  {
    cat: "Lattices", diff: "Advanced",
    q: "What makes Regev's worst-case to average-case reduction stronger than RSA's assumption?",
    a: "RSA only assumes factoring random composites is hard on average. Regev proved that breaking average-case random LWE implies an efficient algorithm for worst-case GapSVP and SIVP on EVERY n-dimensional lattice!",
    short: "Breaking random LWE breaks the worst-case instance of every lattice"
  },
  {
    cat: "Lattices", diff: "Beginner",
    q: "Compare the three lattice structures: Unstructured, Ring/Ideal, and Module lattices.",
    a: "Unstructured (FrodoKEM) uses random matrices — fewest assumptions, huge keys (15+ KB). Ring-LWE/NTRU uses one polynomial ring — smallest keys. Module lattices (ML-KEM, ML-DSA) build small matrices of polynomials, balancing compact keys (~1–2 KB) and security.",
    short: "Unstructured: huge keys; Ring: smallest; Module: balanced NIST standard"
  },
  {
    cat: "Lattices", diff: "Beginner",
    q: "Compare NIST ML-KEM (FIPS 203) and ML-DSA (FIPS 204).",
    a: "ML-KEM (formerly CRYSTALS-Kyber) is a Key Encapsulation Mechanism replacing RSA/ECDH key exchange (Module-LWE; Level-3 pk 1,184B, ct 1,088B). ML-DSA (formerly CRYSTALS-Dilithium) is a Digital Signature scheme replacing RSA/ECDSA (Module-LWE + Module-SIS; Level-3 pk 1,952B, sig 3,309B).",
    short: "ML-KEM (Kyber) = key exchange; ML-DSA (Dilithium) = digital signatures"
  },
  {
    cat: "Lattices", diff: "Advanced",
    q: "What is 'Fiat-Shamir with Aborts' in ML-DSA (Dilithium) signing?",
    a: "The signer masks secret s₁ with random y to form z = y + c·s₁. If z lands too close to the boundary, it could statistically leak s₁ over many signatures — so ML-DSA aborts and retries with a fresh y (rejection sampling) until z lies safely in the center.",
    short: "Rejection sampling discards borderline signatures so statistical bias never leaks s₁"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "Walk through a hybrid Post-Quantum TLS 1.3 HTTPS handshake.",
    a: "ClientHello sends hybrid public key (X25519 32B + ML-KEM-768 1,184B). Server encapsulates an ML-KEM ciphertext (1,088B), computes X25519, and signs the transcript with ML-DSA (3,309B). Client verifies, decapsulates, mixes both secrets via HKDF into AES-256-GCM session keys.",
    short: "Combines X25519 + ML-KEM-768 key exchange with ML-DSA auth and AES-256-GCM"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "Why do organizations deploy HYBRID (X25519 + ML-KEM) rather than pure ML-KEM today?",
    a: "An attacker would have to break BOTH the mature classical elliptic curve X25519 AND the newer lattice scheme ML-KEM to compromise the session key.",
    short: "Security holds unless both classical and post-quantum schemes are broken"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "What non-lattice post-quantum backup algorithms has NIST standardized or selected?",
    a: "Hash-based signatures SLH-DSA (FIPS 205, SPHINCS+) as a backup to ML-DSA, and code-based KEM HQC (plus unstructured FrodoKEM) as backups to ML-KEM.",
    short: "SLH-DSA (hash-based signatures) and HQC (code-based KEM)"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "Why is migration urgency higher for ML-KEM than for ML-DSA?",
    a: "ML-KEM stops 'Harvest Now, Decrypt Later' because recorded key exchanges can be decrypted retroactively years later. ML-DSA signatures on live TLS handshakes cannot be retroactively forged once the session ends (though long-lived root certificates/firmware need early upgrade).",
    short: "Past encrypted traffic can be harvested now, whereas live handshakes can't be forged retroactively"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "What happened in the 2026 stress tests on HAWK and structured lattices?",
    a: "An AI-assisted researcher exposed a weakness in the unstandardized HAWK signature scheme (causing withdrawal), and Anthropic published a quantum result targeting certain structured lattices — but independent review confirmed NIST's ML-KEM and ML-DSA remain unbroken (far beyond 2¹⁰⁰⁰ ops).",
    short: "Unstandardized HAWK fell, but NIST ML-KEM and ML-DSA remained unbroken"
  },
  {
    cat: "Lattices", diff: "Intermediate",
    q: "What is Fully Homomorphic Encryption (FHE) and how does it connect to LWE?",
    a: "FHE lets a server compute directly on encrypted data without decrypting it. Adding two LWE ciphertexts simply adds their plaintexts and their small errors — as long as total noise stays below the decryption threshold (managed via bootstrapping).",
    short: "Computing on encrypted data directly; LWE ciphertexts support additive noise math"
  },

  /* ==================== QUANTUM DOTS & HARDWARE ==================== */
  {
    cat: "Hardware", diff: "Beginner",
    q: "What is a semiconductor quantum dot (silicon spin) qubit?",
    a: "A nanoscale electrostatic potential trap ('artificial atom') in purified ²⁸Si silicon holding single electrons whose spin-up |↑⟩ / spin-down |↓⟩ (or double-dot Singlet |S⟩ / Triplet |T₀⟩) states encode qubits.",
    short: "Electron spins trapped in nanoscale silicon potential wells"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "Why must silicon spin qubits use isotopically purified Silicon-28 (²⁸Si)?",
    a: "Natural silicon contains ~4.7% ²⁹Si atoms whose nuclear magnetic moments create random magnetic fields that rapidly dephase electron spins. Removing 99.9% of ²⁹Si boosts spin coherence T₂ past 10 ms!",
    short: "Removing magnetic ²⁹Si isotopes eliminates nuclear spin noise, pushing T₂ > 10 ms"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "What is the native two-qubit entangling gate in Loss–DiVincenzo quantum dots?",
    a: "The √SWAP gate, realized by briefly lowering the electrostatic barrier between adjacent dots to activate the Heisenberg exchange interaction J(t) S₁·S₂. Applying it twice gives a full SWAP.",
    short: "√SWAP via the Heisenberg exchange interaction J(t)"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "How does Pauli Spin Blockade enable readout of double quantum dot qubits?",
    a: "By the Pauli Exclusion Principle, the antisymmetric Singlet |S⟩ allows both electrons to tunnel into the same dot (0,2) charge state, while the symmetric Triplet |T₀⟩ is blocked in (1,1). A nearby charge sensor detects this voltage difference cleanly.",
    short: "Spin symmetry controls electron tunneling, letting a charge sensor distinguish |S⟩ vs |T₀⟩"
  },
  {
    cat: "Hardware", diff: "Beginner",
    q: "What density and manufacturing advantage do silicon quantum dots have over transmons?",
    a: "Spin qubits are nanoscale (~100 million qubits/cm²) and can leverage existing 300 mm CMOS semiconductor foundry infrastructure (Intel, imec, GlobalFoundries) alongside classical control electronics.",
    short: "~10⁸ qubits/cm² and compatibility with 300 mm CMOS foundries"
  },
  {
    cat: "Hardware", diff: "Beginner",
    q: "What is a Josephson junction and why is it essential for superconducting qubits?",
    a: "Two superconductors separated by a nanometer-thick insulating oxide barrier where Cooper pairs tunnel coherently. It acts as a nonlinear inductor creating unevenly spaced energy levels (anharmonicity) so control pulses address ONLY |0⟩↔|1⟩ without exciting |2⟩.",
    short: "It introduces anharmonicity so pulses isolate |0⟩ and |1⟩ from higher levels"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "Why did the Transmon qubit replace the original Charge qubit (Cooper pair box)?",
    a: "Adding a large shunting capacitor raises E_J / E_C ≈ 50, exponentially suppressing sensitivity to stray 1/f charge noise while preserving enough anharmonicity (200–300 MHz) to drive qubits selectively.",
    short: "A large shunting capacitor (E_J/E_C ≈ 50) suppresses charge noise"
  },
  {
    cat: "Hardware", diff: "Beginner",
    q: "How do Trapped-Ion qubits compare to Superconducting qubits in T₂ coherence and gate speed?",
    a: "Trapped ions achieve T₂ > 1 second–minutes, >99.9% 2Q fidelity, and all-to-all connectivity — but 2Q gates take 0.1–10 ms (~1,000× slower than superconducting 10–100 ns gates).",
    short: "Ions: much longer T₂ and higher fidelity, ~1,000× slower gates"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "How are trapped ions initialized, controlled, entangled, and read out?",
    a: "Initialized via optical pumping + Doppler/sideband cooling; 1Q gates via resonant/Raman lasers; 2Q gates via collective vibrational modes (Mølmer–Sørensen gate); readout via state-selective fluorescence (>99.8% accuracy).",
    short: "Optical pumping, Raman lasers, shared phonons (MS gate), fluorescence readout"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "What are the three leading single-photon sources for photonic quantum computing?",
    a: "1) Semiconductor quantum dots (deterministic, on-demand), 2) Diamond nitrogen-vacancy (NV) centers, and 3) Spontaneous parametric down-conversion (SPDC, probabilistic entangled pairs).",
    short: "Quantum dots, diamond NV centers, and SPDC"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "What is an SNSPD in photonic quantum computing?",
    a: "Superconducting Nanowire Single-Photon Detector cooled to 2–4 K, achieving >98% detection efficiency and sub-20 ps timing jitter — critical because any lost photon acts as an erasure error.",
    short: "Superconducting nanowire detector (>98% efficiency, <20 ps jitter)"
  },
  {
    cat: "Hardware", diff: "Intermediate",
    q: "What makes Neutral Atom processors unique?",
    a: "Individual atoms held in optical tweezers have second-scale coherence, native multi-qubit Rydberg blockade CZ/CCZ gates, and the ability to physically move/rearrange qubits mid-circuit — already demonstrated at 1,000+ atoms.",
    short: "Reconfigurable laser-tweezer arrays with native multi-qubit Rydberg gates"
  },

  /* ==================== NOISE, DECOHERENCE & QEC ==================== */
  {
    cat: "Noise", diff: "Beginner",
    q: "What is the relationship between T₁, T₂, and pure dephasing time T_φ?",
    a: "1/T₂ = 1/(2T₁) + 1/T_φ. T₁ is energy relaxation (|1⟩→|0⟩); T₂ is total phase coherence time (bounded above by 2T₁); T_φ captures pure phase noise from slow fluctuations without energy loss.",
    short: "1/T₂ = 1/(2T₁) + 1/T_φ (so T₂ ≤ 2T₁)"
  },
  {
    cat: "Noise", diff: "Beginner",
    q: "How do Amplitude Damping (T₁) and Phase Damping (T₂) appear visually on the Bloch sphere?",
    a: "Amplitude damping pulls the Bloch vector upward toward the North Pole |0⟩. Phase damping shrinks the horizontal (X, Y) components inward toward the Z-axis while leaving the vertical Z probability unchanged.",
    short: "T₁ pulls toward |0⟩; T₂ contracts toward the Z-axis"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "Why are cosmic ray muons dangerous for quantum error correction?",
    a: "A single cosmic ray strike breaks hundreds of Cooper pairs on a superconducting chip, releasing quasiparticles that trigger CORRELATED simultaneous errors across many qubits — breaking standard QEC assumptions of independent local errors.",
    short: "They cause correlated chip-wide bursts that defeat independent-error QEC assumptions"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "What are Two-Level System (TLS) defects?",
    a: "Microscopic atomic defects in oxide/dielectric layers at Josephson junction interfaces that randomly telegraph between two energy states, causing 1/f noise, frequency drift, and dramatic T₁/T₂ drops if resonant with the qubit.",
    short: "Microscopic oxide defects causing 1/f noise and abrupt coherence drops"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "What is leakage out of the qubit subspace and why is it hard to correct?",
    a: "Control pulses can accidentally drive transmons into higher energy states like |2⟩ or |3⟩ (since anharmonicity is only 200–300 MHz). Standard QEC decoders assume errors stay inside {|0⟩,|1⟩}, making leakage invisible without Leakage Reduction Units (LRUs).",
    short: "Population escaping to |2⟩/|3⟩ becomes invisible to standard Pauli error correction"
  },
  {
    cat: "Noise", diff: "Beginner",
    q: "List the five temperature stages of a typical dilution refrigerator.",
    a: "50 K → 4 K → 800 mK (still) → 100 mK (cold plate) → 10–20 mK (mixing chamber). Cooling uses phase separation of ³He/⁴He isotopes, boosting T₂ ~50,000× vs room temperature.",
    short: "50 K, 4 K, 800 mK, 100 mK, and 10–20 mK"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "Why do superconducting chips use BOTH mu-metal and superconducting aluminum shields?",
    a: "Nested mu-metal (μ_r > 100,000) diverts static/low-frequency Earth fields (~50 μT → <1 nT). Below 1.2 K, aluminum expels magnetic flux via the Meissner effect, blocking high-frequency microwave EMI (>100 dB total).",
    short: "Mu-metal blocks static/low-freq fields; superconducting Al blocks high-freq EMI via Meissner"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "How do DRAG pulse shaping and Dynamical Decoupling (Hahn Echo, CPMG, XY-4) fight noise?",
    a: "DRAG shapes microwave pulses to prevent leakage into |2⟩. Dynamical decoupling inserts rapid flip pulses (like X/Y echoes) faster than low-frequency noise fluctuates so phase errors accumulated before and after the flip cancel out.",
    short: "DRAG prevents |2⟩ leakage; DD refocuses and cancels low-frequency dephasing"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "Distinguish Error Mitigation (e.g. ZNE) from Quantum Error Correction (QEC).",
    a: "Error mitigation (ZNE, PEC) uses classical post-processing and extra circuit shots to extrapolate cleaner expectation values with zero extra qubits (exponential overhead at scale). QEC encodes 1 logical qubit across many physical qubits using real-time syndrome measurements to suppress errors exponentially.",
    short: "Mitigation trades extra shots for cleaner averages; QEC corrects errors live using redundancy"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "How does logical error rate scale below threshold in a distance-d Surface Code?",
    a: "p_L ∝ (p / p_th)^((d + 1)/2). Once physical error rate p is below threshold p_th (~0.1%–1%), increasing code distance d suppresses logical errors exponentially (demonstrated by Google Willow in 2024!).",
    short: "p_L ∝ (p / p_th)^((d+1)/2) — exponential suppression when p < p_th"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "In the 3-qubit bit-flip QEC code (encoding |1⟩ → |111⟩), what syndrome identifies an error on q1?",
    a: "Ancilla checks compute q0⊕q1 and q1⊕q2. An X flip on q1 makes state |101⟩, yielding syndrome (1, 1) — whereas errors on q0, q2, or none yield (1, 0), (0, 1), and (0, 0) respectively.",
    short: "Syndrome (1, 1)"
  },
  {
    cat: "Noise", diff: "Intermediate",
    q: "Why does timing jitter matter so much at 5 GHz qubit frequencies?",
    a: "Phase error is Δφ = 360° × f × Δt. At 5 GHz, just 1 ps of jitter produces 1.8° of phase error per gate (10 ps produces 18°!), rapidly accumulating across deep circuits — driving sub-picosecond clock synchronization.",
    short: "At 5 GHz, 1 ps of timing jitter shifts phase by 1.8° per gate"
  },

  /* ==================== MULTI-SDK & TOOLING ==================== */
  {
    cat: "SDKs", diff: "Beginner",
    q: "How do you run a quantum circuit locally in modern Qiskit 1.x / 2.x?",
    a: "Import QuantumCircuit and StatevectorSampler from qiskit.primitives, build qc = QuantumCircuit(n, n), call sampler.run([qc], shots=1024).result(), and read result[0].data.c.get_counts().",
    short: "Use qiskit.primitives.StatevectorSampler"
  },
  {
    cat: "SDKs", diff: "Beginner",
    q: "How are qubits allocated in Google Cirq?",
    a: "Typically via cirq.LineQubit.range(n) (1D index), cirq.GridQubit.rect(rows, cols) (2D chip layout), or cirq.NamedQubit('alice').",
    short: "cirq.LineQubit.range(n), cirq.GridQubit, or cirq.NamedQubit"
  },
  {
    cat: "SDKs", diff: "Beginner",
    q: "Why does Microsoft Q# (QDK 1.0+) require resetting qubits before releasing them?",
    a: "Q# allocates clean |0⟩ qubits using `use q = Qubit[n];` and mandates they return to |0⟩ (e.g. via ResetAll(q) or MResetEachZ(q)) before going out of scope to prevent dangling entanglement bugs.",
    short: "To prevent leaving qubits entangled or dirty when deallocated back to the pool"
  },
  {
    cat: "SDKs", diff: "Beginner",
    q: "What simulator runs circuits locally without an AWS account in Amazon Braket?",
    a: "from braket.devices import LocalSimulator; device = LocalSimulator(); result = device.run(circuit, shots=1024).result(). Swap LocalSimulator() for AwsDevice(arn) to execute on IonQ, Rigetti, or IQM hardware.",
    short: "braket.devices.LocalSimulator()"
  },
  {
    cat: "SDKs", diff: "Beginner",
    q: "What are the key differences between OpenQASM 2.0 and OpenQASM 3.0?",
    a: "OpenQASM 2.0 uses `qelib1.inc`, `qreg`/`creg`, and static circuits. OpenQASM 3.0 uses `stdgates.inc`, `qubit[n]`/`bit[n]`, native gate modifiers (`ctrl @`, `inv @`, `pow @`), real-time classical control flow (`if/else`, loops), and pulse-level timing.",
    short: "QASM 3.0 adds stdgates.inc, ctrl/inv/pow modifiers, dynamic control flow, and timing"
  },
  {
    cat: "SDKs", diff: "Intermediate",
    q: "How do Qiskit, Cirq, Q#, and Braket name the S† (S-dagger) and √X gates?",
    a: "S†: Qiskit `qc.sdg()`, Cirq `cirq.S**-1`, Q# `Adjoint S()`, Braket `circuit.si()`, Guppy `sdg(q)`. √X: Qiskit `qc.sx()`, Cirq `cirq.X**0.5`, Q# custom/Rx(π/2), Braket `circuit.v()`.",
    short: "Qiskit: sdg/sx; Cirq: S**-1/X**0.5; Q#: Adjoint S; Braket: si/v; Guppy: sdg"
  },
  {
    cat: "SDKs", diff: "Intermediate",
    q: "What makes Quantinuum's Guppy (guppylang) different from circuit-building SDKs like Qiskit or Cirq?",
    a: "Guppy is a strongly typed, quantum-first language embedded directly in Python using the `@guppy` decorator. It enforces linear qubit ownership (qubits cannot be accidentally cloned or leaked and must be consumed via `measure()` or `discard()`), uses explicit `angle` half-turn units (`pi / 2`), natively supports real-time mid-circuit measurement control flow, and runs locally on the Selene emulator (`main.emulator(n_qubits=...).run()`).",
    short: "Linear qubit ownership, explicit half-turn angle type, native dynamic control flow, and Selene emulator"
  }
];
