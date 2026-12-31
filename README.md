# Quantum Circuit Studio

An interactive, zero-build browser playground for designing quantum circuits, inspecting live statevectors and Bloch spheres, and generating runnable code for **Qiskit**, **Google Cirq**, **Microsoft Q# (QDK 1.0+)**, **Amazon Braket**, **Quantinuum Guppy**, **OpenQASM 2.0**, and **OpenQASM 3.0**.

> Built with pure HTML, CSS, and vanilla JavaScript — runs 100% client-side with no build step, backend, or dependencies.

---

## Features

### 49-Gate & Operation Library
- **Pauli / Clifford:** `I`, `H`, `X`, `Y`, `Z`, `S`, `S†`, `√X` (`SX`), `√X†`, `√Y` (`SY`), `T`, `T†`
- **Rotations & Universal:** `RX(θ)`, `RY(θ)`, `RZ(θ)`, `P(λ)`, `U1(λ)`, `U2(φ,λ)`, `U(θ,φ,λ)` (`U3`)
- **Controlled (2-qubit):** `CX`, `CY`, `CZ`, `CH`, `CS`, `CS†`, `CT`, `C√X`, `CRX(θ)`, `CRY(θ)`, `CRZ(θ)`, `CP(λ)`, `CU(θ,φ,λ)`
- **Entangling & Hardware-Native (2-qubit):** `SWAP`, `√SWAP`, `iSWAP`, `iSWAP†`, `DCX`, `ECR`, `RXX(θ)`, `RYY(θ)`, `RZZ(θ)`, `RZX(θ)`
- **Multi-Qubit (3–4 qubits):** `CCX` (Toffoli), `CCZ`, `CSWAP` (Fredkin), `C3X` (3-Control X / MCX)
- **Circuit Operations:** `M` (Measure), `|0⟩` (Reset), `BAR` (Barrier)

### Interview Prep & Assessment
- **2,150+ Interview Q&A Bank (`interview.html`):** Searchable, filterable by 11 topics / difficulty / source, bookmarkable, random jump, and JSON export
- **100-Question Knowledge Test (`quiz.html`):** Balanced 100Q (or 25Q/50Q) quiz with Exam & Instant Study modes, timer, auto-save, 1–100 navigator grid, score ring, topic breakdown, answer review, and retake-missed mode

### Multi-SDK Code Generation
Live, syntax-highlighted code with line numbers, **Copy**, and **Download** (`.py`, `.qs`, `.qasm`):
- **Qiskit 1.x / 2.x** (`QuantumCircuit` + `StatevectorSampler`)
- **Google Cirq** (`cirq.LineQubit.range(n)` + `cirq.Simulator()`)
- **Microsoft Q# (QDK 1.0+)** (`Std.Intrinsic` + on-demand helper operations + `MResetEachZ`)
- **Amazon Braket** (`braket.circuits.Circuit` + `LocalSimulator()`)
- **Quantinuum Guppy** (`@guppy`, `guppylang.std.quantum`, linear qubits, `angle` half-turns, Selene emulator)
- **OpenQASM 2.0** (`qelib1.inc` + custom gate definitions when used)
- **OpenQASM 3.0** (`stdgates.inc` + `ctrl @` / `inv @` / `pow @` modifiers)

### Interactive Composer & Visualizers
- **Drag-and-drop & click-to-place** editing with move, flip-qubits (`q0 ↔ q1`), inline parameter sliders, numeric inputs, and `π`-fraction preset chips
- **Undo / Redo** (`Ctrl+Z` / `Ctrl+Y`), keyboard shortcuts (`Esc`, `Delete`), `Measure All`, `Compact`, and **JSON Export / Import**
- **43 Preset Circuits (39 Rotation-Free):** Grouped across **Foundations & 2Q** (`SWAP`, `SWAP via 3 CNOTs`, 4 Bell states, Interference `H·H` vs `H·Z·H`), **Quantum Communications** (Teleportation `|1⟩`/`|+⟩`, Superdense Coding `00–11`, Entanglement Swapping, GHZ), **Cryptography & QKD** (`BB84` clean & Eve detected, `E91`, `B92`, Secret Sharing, Shor period-2 demo, LWE noisy parity toy), **Quantum Dots & Spin Qubits** (Singlet `|S⟩`, Triplet `|T₀⟩`, `√SWAP` entangler, `√SWAP²=SWAP`, Pauli Spin Blockade readout, 3-dot CZ chain), **Classic Algorithms & QEC** (Grover 2q/3q, BV, DJ, 3q Bit-Flip QEC), and **Advanced (With Rotations)** (QFT, Swap Test, Teleport `RY+T`, QAOA)
- **Built-in Documentation & Guides (`Docs` modal + contextual links):** Complete reference docs for **all 49 gates**, **all 43 presets**, and **8 deep-dive concept guides** (Amplitudes/Phase/Interference, Dirac/Bloch, Entanglement, 2Q Workshop, Quantum Dots & Hardware, Quantum Communications, Quantum & Post-Quantum Cryptography with Shor/LWE/ML-KEM/ML-DSA/TLS 1.3, and Noise/Decoherence/Scaling)
- **Statevector & Bloch Spheres:** Live marginal `P(|1⟩)` indicators on each wire, reduced single-qubit Bloch spheres with vector radius `|r|` and purity `P`, amplitude list with phase wheels, and **MSB / LSB (Qiskit)** bit-order toggle
- **Histogram:** Ideal probabilities vs sampled measurement counts (`128` / `512` / `1024` / `4096` shots) with re-sampling
- **5 UI Themes:** `Obsidian`, `Midnight`, `Solaris Light`, `Nordic`, and `Terminal` (persisted in `localStorage`)

---

## Project Structure

```text
├── index.html            # Quantum Circuit Studio (three-pane IDE)
├── interview.html        # 2,150+ Interview Q&A Bank
├── quiz.html             # 100-Question Knowledge Test & Score Report
├── style.css             # Multi-theme styles & responsive IDE layout
├── learning.css          # Shared styles for Interview Bank & 100Q Test
├── gates.js              # 49 gate definitions, categories & 43 presets
├── simulator.js          # Exact statevector simulator, Bloch spheres & metrics
├── codegen.js            # Qiskit, Cirq, Q#, Braket, Guppy, OpenQASM 2/3 generators
├── docs.js               # Complete docs for 49 gates, 43 presets & 8 guides
├── questions_curated.js  # Curated deep-dive conceptual interview Q&A bank
├── questions.js          # 2,150+ verified Q&A generator & 100Q quiz engine
└── app.js                # Drag-and-drop controller, history, docs modal & SVGs
```

---

## Local Usage

Open `index.html` directly in any modern browser — no server or install required.

---

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`master`** (or `main`) and folder **`/ (root)`**, then click **Save**.

---

## License

[MIT](LICENSE)
