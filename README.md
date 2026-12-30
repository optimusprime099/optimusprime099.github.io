# Quantum Circuit Studio

An interactive, zero-build browser playground for designing quantum circuits, inspecting live statevectors and Bloch spheres, and generating runnable code for **Qiskit**, **Google Cirq**, **Microsoft Q# (QDK 1.0+)**, **OpenQASM 2.0**, and **OpenQASM 3.0**.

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

### Multi-SDK Code Generation
Live, syntax-highlighted code with line numbers, **Copy**, and **Download** (`.py`, `.qs`, `.qasm`):
- **Qiskit 1.x / 2.x** (`QuantumCircuit` + `StatevectorSampler`)
- **Google Cirq** (`cirq.LineQubit.range(n)` + `cirq.Simulator()`)
- **Microsoft Q# (QDK 1.0+)** (`Std.Intrinsic` + on-demand helper operations + `MResetEachZ`)
- **OpenQASM 2.0** (`qelib1.inc` + custom gate definitions when used)
- **OpenQASM 3.0** (`stdgates.inc` + `ctrl @` / `inv @` / `pow @` modifiers)

### Interactive Composer & Visualizers
- **Drag-and-drop & click-to-place** editing with move, flip-qubits (`q0 ↔ q1`), inline parameter sliders, numeric inputs, and `π`-fraction preset chips
- **Undo / Redo** (`Ctrl+Z` / `Ctrl+Y`), keyboard shortcuts (`Esc`, `Delete`), `Measure All`, `Compact`, and **JSON Export / Import**
- **13 Preset Algorithms:** Bell `|Φ⁺⟩`, Bell `|Ψ⁻⟩`, 4-Qubit GHZ, Uniform Superposition, Grover Search `|11⟩`, 3-Qubit QFT, Bernstein-Vazirani `101`, Deutsch-Jozsa, Phase Kickback, Swap Test, Quantum Teleportation, Ising/QAOA Layer, and Toffoli/`C3X` Logic
- **Statevector & Bloch Spheres:** Live marginal `P(|1⟩)` indicators on each wire, reduced single-qubit Bloch spheres with vector radius `|r|` and purity `P`, amplitude list with phase wheels, and **MSB / LSB (Qiskit)** bit-order toggle
- **Histogram:** Ideal probabilities vs sampled measurement counts (`128` / `512` / `1024` / `4096` shots) with re-sampling
- **5 UI Themes:** `Obsidian`, `Midnight`, `Solaris Light`, `Nordic`, and `Terminal` (persisted in `localStorage`)

---

## Project Structure

```text
├── index.html      # Three-pane IDE layout
├── style.css       # Multi-theme styles & responsive layout
├── gates.js        # Gate definitions, categories & preset algorithms
├── simulator.js    # Exact statevector simulator, Bloch spheres & metrics
├── codegen.js      # Qiskit, Cirq, Q#, OpenQASM 2/3 generators & highlighter
└── app.js          # Drag-and-drop controller, history & SVG visualizers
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
