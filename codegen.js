/* Multi-Framework Quantum Code Generators: Qiskit, Cirq, Q#, Amazon Braket, Quantinuum Guppy, OpenQASM 2.0 & 3.0 */

function sortedOps(operations) {
  return [...operations].sort((a, b) => a.column - b.column || (a.order || 0) - (b.order || 0));
}

function pVal(op, key, mode, fallback = 0) {
  return formatAngle(getParamVal(op, key, fallback), mode);
}

/* ==================== 1. QISKIT (Python 1.x / 2.x) ==================== */
function generateQiskit(nQubits, operations, shots = 1024) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const imports = new Set(["from qiskit import QuantumCircuit"]);
  const hasParams = ops.some(o => GATE_DEFS[o.gate]?.params);
  if (hasParams || used.has("SY") || used.has("CT")) imports.add("import numpy as np");
  if (used.has("CS")) imports.add("from qiskit.circuit.library import CSGate");
  if (used.has("CSDG")) imports.add("from qiskit.circuit.library import CSdgGate");
  if (used.has("CT")) imports.add("from qiskit.circuit.library import TGate");
  if (used.has("SSWAP")) imports.add("from qiskit.circuit.library import SwapGate");
  if (used.has("ISWAPDG")) imports.add("from qiskit.circuit.library import iSwapGate");
  if (used.has("CCZ")) imports.add("from qiskit.circuit.library import ZGate");

  const hasMeasure = used.has("M");
  const lines = [...imports, ""];
  lines.push(`# Create a ${nQubits}-qubit quantum circuit`);
  lines.push(`qc = QuantumCircuit(${nQubits}, ${nQubits})`);
  lines.push("");

  let measIdx = 0;
  for (const op of ops) {
    const q = op.qubits;
    const qs = q.join(", ");
    switch (op.gate) {
      case "I": lines.push(`qc.id(${q[0]})`); break;
      case "H": lines.push(`qc.h(${q[0]})`); break;
      case "X": lines.push(`qc.x(${q[0]})`); break;
      case "Y": lines.push(`qc.y(${q[0]})`); break;
      case "Z": lines.push(`qc.z(${q[0]})`); break;
      case "S": lines.push(`qc.s(${q[0]})`); break;
      case "SDG": lines.push(`qc.sdg(${q[0]})`); break;
      case "SX": lines.push(`qc.sx(${q[0]})`); break;
      case "SXDG": lines.push(`qc.sxdg(${q[0]})`); break;
      case "SY": lines.push(`qc.ry(np.pi/2, ${q[0]})  # √Y up to global phase`); break;
      case "T": lines.push(`qc.t(${q[0]})`); break;
      case "TDG": lines.push(`qc.tdg(${q[0]})`); break;
      case "RX": lines.push(`qc.rx(${pVal(op,"theta","py")}, ${q[0]})`); break;
      case "RY": lines.push(`qc.ry(${pVal(op,"theta","py")}, ${q[0]})`); break;
      case "RZ": lines.push(`qc.rz(${pVal(op,"theta","py")}, ${q[0]})`); break;
      case "P": lines.push(`qc.p(${pVal(op,"lambda","py")}, ${q[0]})`); break;
      case "U1": lines.push(`qc.p(${pVal(op,"lambda","py")}, ${q[0]})  # U1(λ) ≡ P(λ)`); break;
      case "U2": lines.push(`qc.u(np.pi/2, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")}, ${q[0]})  # U2`); break;
      case "U3": lines.push(`qc.u(${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")}, ${q[0]})`); break;
      case "CX": lines.push(`qc.cx(${qs})`); break;
      case "CY": lines.push(`qc.cy(${qs})`); break;
      case "CZ": lines.push(`qc.cz(${qs})`); break;
      case "CH": lines.push(`qc.ch(${qs})`); break;
      case "CS": lines.push(`qc.append(CSGate(), [${qs}])`); break;
      case "CSDG": lines.push(`qc.append(CSdgGate(), [${qs}])`); break;
      case "CT": lines.push(`qc.append(TGate().control(1), [${qs}])`); break;
      case "CSX": lines.push(`qc.csx(${qs})`); break;
      case "CRX": lines.push(`qc.crx(${pVal(op,"theta","py")}, ${qs})`); break;
      case "CRY": lines.push(`qc.cry(${pVal(op,"theta","py")}, ${qs})`); break;
      case "CRZ": lines.push(`qc.crz(${pVal(op,"theta","py")}, ${qs})`); break;
      case "CP": lines.push(`qc.cp(${pVal(op,"lambda","py")}, ${qs})`); break;
      case "CU": lines.push(`qc.cu(${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")}, 0, ${qs})`); break;
      case "SWAP": lines.push(`qc.swap(${qs})`); break;
      case "SSWAP": lines.push(`qc.append(SwapGate().power(0.5), [${qs}])`); break;
      case "ISWAP": lines.push(`qc.iswap(${qs})`); break;
      case "ISWAPDG": lines.push(`qc.append(iSwapGate().inverse(), [${qs}])`); break;
      case "DCX": lines.push(`qc.dcx(${qs})`); break;
      case "ECR": lines.push(`qc.ecr(${qs})`); break;
      case "RXX": lines.push(`qc.rxx(${pVal(op,"theta","py")}, ${qs})`); break;
      case "RYY": lines.push(`qc.ryy(${pVal(op,"theta","py")}, ${qs})`); break;
      case "RZZ": lines.push(`qc.rzz(${pVal(op,"theta","py")}, ${qs})`); break;
      case "RZX": lines.push(`qc.rzx(${pVal(op,"theta","py")}, ${qs})`); break;
      case "CCX": lines.push(`qc.ccx(${qs})`); break;
      case "CCZ": lines.push(`qc.append(ZGate().control(2), [${qs}])  # CCZ`); break;
      case "CSWAP": lines.push(`qc.cswap(${qs})`); break;
      case "C3X": lines.push(`qc.mcx([${q.slice(0,3).join(", ")}], ${q[3]})`); break;
      case "M":
        lines.push(`qc.measure(${q[0]}, ${q[0]})`);
        measIdx++;
        break;
      case "RESET": lines.push(`qc.reset(${q[0]})`); break;
      case "BARRIER": lines.push(`qc.barrier()`); break;
    }
  }

  if (!hasMeasure) {
    lines.push("");
    lines.push("# Measure all qubits");
    lines.push(`qc.measure(range(${nQubits}), range(${nQubits}))`);
  }

  lines.push("");
  lines.push("# Simulate using StatevectorSampler (Qiskit 1.x / 2.x)");
  lines.push("from qiskit.primitives import StatevectorSampler");
  lines.push("sampler = StatevectorSampler()");
  lines.push(`result = sampler.run([qc], shots=${shots}).result()`);
  lines.push("counts = result[0].data.c.get_counts()");
  lines.push("print(counts)");
  return lines.join("\n");
}

/* ==================== 2. GOOGLE CIRQ (Python) ==================== */
function generateCirq(nQubits, operations, shots = 1024) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const lines = ["import cirq", "import numpy as np", ""];

  // Add lightweight helper definitions only if needed
  if (used.has("U2") || used.has("U3") || used.has("CU")) {
    lines.push("def _u3_gate(theta, phi, lam):");
    lines.push("    c, s = np.cos(theta / 2), np.sin(theta / 2)");
    lines.push("    return cirq.MatrixGate(np.array([");
    lines.push("        [c, -np.exp(1j * lam) * s],");
    lines.push("        [np.exp(1j * phi) * s, np.exp(1j * (phi + lam)) * c],");
    lines.push("    ], dtype=complex))");
    lines.push("");
  }
  if (used.has("ECR")) {
    lines.push("ECR_GATE = cirq.MatrixGate(np.array([");
    lines.push("    [0, 0, 1, 1j],");
    lines.push("    [0, 0, 1j, 1],");
    lines.push("    [1, -1j, 0, 0],");
    lines.push("    [-1j, 1, 0, 0],");
    lines.push("], dtype=complex) / np.sqrt(2))");
    lines.push("");
  }

  lines.push(`# Allocate ${nQubits} line qubits`);
  lines.push(`q = cirq.LineQubit.range(${nQubits})`);
  lines.push("circuit = cirq.Circuit()");
  lines.push("");

  const measured = [];
  for (const op of ops) {
    const q = op.qubits;
    const qs = q.map(i => `q[${i}]`).join(", ");
    switch (op.gate) {
      case "I": lines.push(`circuit.append(cirq.I(q[${q[0]}]))`); break;
      case "H": lines.push(`circuit.append(cirq.H(q[${q[0]}]))`); break;
      case "X": lines.push(`circuit.append(cirq.X(q[${q[0]}]))`); break;
      case "Y": lines.push(`circuit.append(cirq.Y(q[${q[0]}]))`); break;
      case "Z": lines.push(`circuit.append(cirq.Z(q[${q[0]}]))`); break;
      case "S": lines.push(`circuit.append(cirq.S(q[${q[0]}]))`); break;
      case "SDG": lines.push(`circuit.append((cirq.S**-1)(q[${q[0]}]))`); break;
      case "SX": lines.push(`circuit.append((cirq.X**0.5)(q[${q[0]}]))`); break;
      case "SXDG": lines.push(`circuit.append((cirq.X**-0.5)(q[${q[0]}]))`); break;
      case "SY": lines.push(`circuit.append((cirq.Y**0.5)(q[${q[0]}]))`); break;
      case "T": lines.push(`circuit.append(cirq.T(q[${q[0]}]))`); break;
      case "TDG": lines.push(`circuit.append((cirq.T**-1)(q[${q[0]}]))`); break;
      case "RX": lines.push(`circuit.append(cirq.rx(${pVal(op,"theta","py")})(q[${q[0]}]))`); break;
      case "RY": lines.push(`circuit.append(cirq.ry(${pVal(op,"theta","py")})(q[${q[0]}]))`); break;
      case "RZ": lines.push(`circuit.append(cirq.rz(${pVal(op,"theta","py")})(q[${q[0]}]))`); break;
      case "P":
      case "U1":
        lines.push(`circuit.append(cirq.ZPowGate(exponent=(${pVal(op,"lambda","py")}) / np.pi)(q[${q[0]}]))`);
        break;
      case "U2":
        lines.push(`circuit.append(_u3_gate(np.pi/2, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")})(q[${q[0]}]))`);
        break;
      case "U3":
        lines.push(`circuit.append(_u3_gate(${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")})(q[${q[0]}]))`);
        break;
      case "CX": lines.push(`circuit.append(cirq.CNOT(${qs}))`); break;
      case "CY": lines.push(`circuit.append(cirq.Y.controlled()(${qs}))`); break;
      case "CZ": lines.push(`circuit.append(cirq.CZ(${qs}))`); break;
      case "CH": lines.push(`circuit.append(cirq.H.controlled()(${qs}))`); break;
      case "CS": lines.push(`circuit.append(cirq.S.controlled()(${qs}))`); break;
      case "CSDG": lines.push(`circuit.append((cirq.S**-1).controlled()(${qs}))`); break;
      case "CT": lines.push(`circuit.append(cirq.T.controlled()(${qs}))`); break;
      case "CSX": lines.push(`circuit.append((cirq.X**0.5).controlled()(${qs}))`); break;
      case "CRX": lines.push(`circuit.append(cirq.rx(${pVal(op,"theta","py")}).controlled()(${qs}))`); break;
      case "CRY": lines.push(`circuit.append(cirq.ry(${pVal(op,"theta","py")}).controlled()(${qs}))`); break;
      case "CRZ": lines.push(`circuit.append(cirq.rz(${pVal(op,"theta","py")}).controlled()(${qs}))`); break;
      case "CP": lines.push(`circuit.append(cirq.CZPowGate(exponent=(${pVal(op,"lambda","py")}) / np.pi)(${qs}))`); break;
      case "CU": lines.push(`circuit.append(_u3_gate(${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")}).controlled()(${qs}))`); break;
      case "SWAP": lines.push(`circuit.append(cirq.SWAP(${qs}))`); break;
      case "SSWAP": lines.push(`circuit.append((cirq.SWAP**0.5)(${qs}))`); break;
      case "ISWAP": lines.push(`circuit.append(cirq.ISWAP(${qs}))`); break;
      case "ISWAPDG": lines.push(`circuit.append((cirq.ISWAP**-1)(${qs}))`); break;
      case "DCX":
        lines.push(`circuit.append([cirq.CNOT(q[${q[0]}], q[${q[1]}]), cirq.CNOT(q[${q[1]}], q[${q[0]}])])  # DCX`);
        break;
      case "ECR": lines.push(`circuit.append(ECR_GATE(${qs}))`); break;
      case "RXX": lines.push(`circuit.append(cirq.rxx(${pVal(op,"theta","py")})(${qs}))`); break;
      case "RYY": lines.push(`circuit.append(cirq.ryy(${pVal(op,"theta","py")})(${qs}))`); break;
      case "RZZ": lines.push(`circuit.append(cirq.rzz(${pVal(op,"theta","py")})(${qs}))`); break;
      case "RZX":
        lines.push(`circuit.append([cirq.H(q[${q[1]}]), cirq.rzz(${pVal(op,"theta","py")})(q[${q[0]}], q[${q[1]}]), cirq.H(q[${q[1]}])])  # RZX`);
        break;
      case "CCX": lines.push(`circuit.append(cirq.TOFFOLI(${qs}))`); break;
      case "CCZ": lines.push(`circuit.append(cirq.CCZ(${qs}))`); break;
      case "CSWAP": lines.push(`circuit.append(cirq.CSWAP(${qs}))`); break;
      case "C3X": lines.push(`circuit.append(cirq.X.controlled(num_controls=3)(${qs}))`); break;
      case "M":
        lines.push(`circuit.append(cirq.measure(q[${q[0]}], key="q${q[0]}"))`);
        measured.push(q[0]);
        break;
      case "RESET": lines.push(`circuit.append(cirq.reset(q[${q[0]}]))`); break;
      case "BARRIER": lines.push(`# --- barrier ---`); break;
    }
  }

  if (measured.length === 0) {
    lines.push("");
    lines.push("# Measure all qubits");
    lines.push("circuit.append(cirq.measure(*q, key=\"result\"))");
  }

  lines.push("");
  lines.push("print(circuit)");
  lines.push("");
  lines.push("# Run on Cirq's statevector simulator");
  lines.push("simulator = cirq.Simulator()");
  lines.push(`result = simulator.run(circuit, repetitions=${shots})`);
  lines.push(measured.length === 0
    ? `print(result.histogram(key="result"))`
    : `print(result.multi_measurement_histogram(keys=[${[...new Set(measured)].map(i => `"q${i}"`).join(", ")}]))`);
  return lines.join("\n");
}

/* ==================== 3. MICROSOFT Q# (QDK 1.0+) ==================== */
function generateQSharp(nQubits, operations) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const lines = [
    "namespace QuantumPlayground {",
    "    import Std.Intrinsic.*;",
    "    import Std.Math.*;",
    "    import Std.Measurement.*;",
    ""
  ];

  // Helper operations only injected when referenced
  if (used.has("SX") || used.has("CSX") || used.has("SSWAP")) {
    lines.push("    operation SX(target : Qubit) : Unit is Adj + Ctl {");
    lines.push("        H(target); S(target); H(target);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("SXDG")) {
    lines.push("    operation SXAdj(target : Qubit) : Unit is Adj + Ctl {");
    lines.push("        H(target); Adjoint S(target); H(target);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("SY")) {
    lines.push("    operation SY(target : Qubit) : Unit is Adj + Ctl {");
    lines.push("        Ry(PI() / 2.0, target);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("U2") || used.has("U3") || used.has("CU")) {
    lines.push("    operation U3(theta : Double, phi : Double, lam : Double, target : Qubit) : Unit is Adj + Ctl {");
    lines.push("        Rz(lam, target);");
    lines.push("        Ry(theta, target);");
    lines.push("        Rz(phi, target);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("SSWAP")) {
    lines.push("    operation SqrtSwap(a : Qubit, b : Qubit) : Unit is Adj + Ctl {");
    lines.push("        CNOT(b, a);");
    lines.push("        Controlled SX([a], b);");
    lines.push("        CNOT(b, a);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("ISWAP") || used.has("ISWAPDG")) {
    lines.push("    operation ISwap(a : Qubit, b : Qubit) : Unit is Adj + Ctl {");
    lines.push("        Rxx(-PI() / 2.0, a, b);");
    lines.push("        Ryy(-PI() / 2.0, a, b);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("DCX")) {
    lines.push("    operation DCX(a : Qubit, b : Qubit) : Unit is Adj + Ctl {");
    lines.push("        CNOT(a, b);");
    lines.push("        CNOT(b, a);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("RZX") || used.has("ECR")) {
    lines.push("    operation Rzx(theta : Double, a : Qubit, b : Qubit) : Unit is Adj + Ctl {");
    lines.push("        H(b);");
    lines.push("        Rzz(theta, a, b);");
    lines.push("        H(b);");
    lines.push("    }");
    lines.push("");
  }
  if (used.has("ECR")) {
    lines.push("    operation ECR(a : Qubit, b : Qubit) : Unit is Adj + Ctl {");
    lines.push("        Rzx(PI() / 4.0, a, b);");
    lines.push("        X(a);");
    lines.push("        Rzx(-PI() / 4.0, a, b);");
    lines.push("    }");
    lines.push("");
  }

  lines.push("    @EntryPoint()");
  lines.push("    operation Main() : Result[] {");
  lines.push(`        use q = Qubit[${nQubits}];`);
  lines.push("");

  const hasExplicitMeasure = ops.some(o => o.gate === "M");
  if (hasExplicitMeasure) {
    lines.push(`        mutable results = [Zero, size = ${nQubits}];`);
    lines.push("");
  }

  for (const op of ops) {
    const q = op.qubits;
    const I = "        ";
    switch (op.gate) {
      case "I": lines.push(`${I}I(q[${q[0]}]);`); break;
      case "H": lines.push(`${I}H(q[${q[0]}]);`); break;
      case "X": lines.push(`${I}X(q[${q[0]}]);`); break;
      case "Y": lines.push(`${I}Y(q[${q[0]}]);`); break;
      case "Z": lines.push(`${I}Z(q[${q[0]}]);`); break;
      case "S": lines.push(`${I}S(q[${q[0]}]);`); break;
      case "SDG": lines.push(`${I}Adjoint S(q[${q[0]}]);`); break;
      case "SX": lines.push(`${I}SX(q[${q[0]}]);`); break;
      case "SXDG": lines.push(`${I}SXAdj(q[${q[0]}]);`); break;
      case "SY": lines.push(`${I}SY(q[${q[0]}]);`); break;
      case "T": lines.push(`${I}T(q[${q[0]}]);`); break;
      case "TDG": lines.push(`${I}Adjoint T(q[${q[0]}]);`); break;
      case "RX": lines.push(`${I}Rx(${pVal(op,"theta","qs")}, q[${q[0]}]);`); break;
      case "RY": lines.push(`${I}Ry(${pVal(op,"theta","qs")}, q[${q[0]}]);`); break;
      case "RZ": lines.push(`${I}Rz(${pVal(op,"theta","qs")}, q[${q[0]}]);`); break;
      case "P":
      case "U1": lines.push(`${I}R1(${pVal(op,"lambda","qs")}, q[${q[0]}]);`); break;
      case "U2": lines.push(`${I}U3(PI() / 2.0, ${pVal(op,"phi","qs")}, ${pVal(op,"lambda","qs")}, q[${q[0]}]);`); break;
      case "U3": lines.push(`${I}U3(${pVal(op,"theta","qs")}, ${pVal(op,"phi","qs")}, ${pVal(op,"lambda","qs")}, q[${q[0]}]);`); break;
      case "CX": lines.push(`${I}CNOT(q[${q[0]}], q[${q[1]}]);`); break;
      case "CY": lines.push(`${I}Controlled Y([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CZ": lines.push(`${I}CZ(q[${q[0]}], q[${q[1]}]);`); break;
      case "CH": lines.push(`${I}Controlled H([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CS": lines.push(`${I}Controlled S([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CSDG": lines.push(`${I}Controlled Adjoint S([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CT": lines.push(`${I}Controlled T([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CSX": lines.push(`${I}Controlled SX([q[${q[0]}]], q[${q[1]}]);`); break;
      case "CRX": lines.push(`${I}Controlled Rx([q[${q[0]}]], (${pVal(op,"theta","qs")}, q[${q[1]}]));`); break;
      case "CRY": lines.push(`${I}Controlled Ry([q[${q[0]}]], (${pVal(op,"theta","qs")}, q[${q[1]}]));`); break;
      case "CRZ": lines.push(`${I}Controlled Rz([q[${q[0]}]], (${pVal(op,"theta","qs")}, q[${q[1]}]));`); break;
      case "CP": lines.push(`${I}Controlled R1([q[${q[0]}]], (${pVal(op,"lambda","qs")}, q[${q[1]}]));`); break;
      case "CU": lines.push(`${I}Controlled U3([q[${q[0]}]], (${pVal(op,"theta","qs")}, ${pVal(op,"phi","qs")}, ${pVal(op,"lambda","qs")}, q[${q[1]}]));`); break;
      case "SWAP": lines.push(`${I}SWAP(q[${q[0]}], q[${q[1]}]);`); break;
      case "SSWAP": lines.push(`${I}SqrtSwap(q[${q[0]}], q[${q[1]}]);`); break;
      case "ISWAP": lines.push(`${I}ISwap(q[${q[0]}], q[${q[1]}]);`); break;
      case "ISWAPDG": lines.push(`${I}Adjoint ISwap(q[${q[0]}], q[${q[1]}]);`); break;
      case "DCX": lines.push(`${I}DCX(q[${q[0]}], q[${q[1]}]);`); break;
      case "ECR": lines.push(`${I}ECR(q[${q[0]}], q[${q[1]}]);`); break;
      case "RXX": lines.push(`${I}Rxx(${pVal(op,"theta","qs")}, q[${q[0]}], q[${q[1]}]);`); break;
      case "RYY": lines.push(`${I}Ryy(${pVal(op,"theta","qs")}, q[${q[0]}], q[${q[1]}]);`); break;
      case "RZZ": lines.push(`${I}Rzz(${pVal(op,"theta","qs")}, q[${q[0]}], q[${q[1]}]);`); break;
      case "RZX": lines.push(`${I}Rzx(${pVal(op,"theta","qs")}, q[${q[0]}], q[${q[1]}]);`); break;
      case "CCX": lines.push(`${I}CCNOT(q[${q[0]}], q[${q[1]}], q[${q[2]}]);`); break;
      case "CCZ": lines.push(`${I}Controlled Z([q[${q[0]}], q[${q[1]}]], q[${q[2]}]);`); break;
      case "CSWAP": lines.push(`${I}Controlled SWAP([q[${q[0]}]], (q[${q[1]}], q[${q[2]}]));`); break;
      case "C3X": lines.push(`${I}Controlled X([q[${q[0]}], q[${q[1]}], q[${q[2]}]], q[${q[3]}]);`); break;
      case "M": lines.push(`${I}set results w/= ${q[0]} <- M(q[${q[0]}]);`); break;
      case "RESET": lines.push(`${I}Reset(q[${q[0]}]);`); break;
      case "BARRIER": lines.push(`${I}// barrier`); break;
    }
  }

  lines.push("");
  if (hasExplicitMeasure) {
    lines.push("        ResetAll(q);");
    lines.push("        return results;");
  } else {
    lines.push("        // Measure and reset all qubits");
    lines.push("        return MResetEachZ(q);");
  }
  lines.push("    }");
  lines.push("}");
  return lines.join("\n");
}

/* ==================== 4. AMAZON BRAKET (Python) ==================== */
function generateBraket(nQubits, operations, shots = 1024) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const lines = [
    "from braket.circuits import Circuit",
    "from braket.devices import LocalSimulator"
  ];
  const hasParams = ops.some(o => GATE_DEFS[o.gate]?.params);
  if (hasParams || used.has("SY")) lines.push("import numpy as np");

  lines.push("");
  lines.push(`# Build a ${nQubits}-qubit Amazon Braket circuit`);
  lines.push("circuit = Circuit()");
  lines.push("");

  for (const op of ops) {
    const q = op.qubits;
    const qs = q.join(", ");
    switch (op.gate) {
      case "I": lines.push(`circuit.i(${q[0]})`); break;
      case "H": lines.push(`circuit.h(${q[0]})`); break;
      case "X": lines.push(`circuit.x(${q[0]})`); break;
      case "Y": lines.push(`circuit.y(${q[0]})`); break;
      case "Z": lines.push(`circuit.z(${q[0]})`); break;
      case "S": lines.push(`circuit.s(${q[0]})`); break;
      case "SDG": lines.push(`circuit.si(${q[0]})  # S†`); break;
      case "SX": lines.push(`circuit.v(${q[0]})  # √X`); break;
      case "SXDG": lines.push(`circuit.vi(${q[0]})  # √X†`); break;
      case "SY": lines.push(`circuit.ry(${q[0]}, np.pi/2)  # √Y up to global phase`); break;
      case "T": lines.push(`circuit.t(${q[0]})`); break;
      case "TDG": lines.push(`circuit.ti(${q[0]})  # T†`); break;
      case "RX": lines.push(`circuit.rx(${q[0]}, ${pVal(op,"theta","py")})`); break;
      case "RY": lines.push(`circuit.ry(${q[0]}, ${pVal(op,"theta","py")})`); break;
      case "RZ": lines.push(`circuit.rz(${q[0]}, ${pVal(op,"theta","py")})`); break;
      case "P":
      case "U1": lines.push(`circuit.phaseshift(${q[0]}, ${pVal(op,"lambda","py")})`); break;
      case "U2": lines.push(`circuit.u(${q[0]}, np.pi/2, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")})  # U2`); break;
      case "U3": lines.push(`circuit.u(${q[0]}, ${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")})`); break;
      case "CX": lines.push(`circuit.cnot(${qs})`); break;
      case "CY": lines.push(`circuit.cy(${qs})`); break;
      case "CZ": lines.push(`circuit.cz(${qs})`); break;
      case "CH": lines.push(`circuit.h(${q[1]}, control=${q[0]})`); break;
      case "CS": lines.push(`circuit.s(${q[1]}, control=${q[0]})`); break;
      case "CSDG": lines.push(`circuit.si(${q[1]}, control=${q[0]})`); break;
      case "CT": lines.push(`circuit.t(${q[1]}, control=${q[0]})`); break;
      case "CSX": lines.push(`circuit.v(${q[1]}, control=${q[0]})`); break;
      case "CRX": lines.push(`circuit.rx(${q[1]}, ${pVal(op,"theta","py")}, control=${q[0]})`); break;
      case "CRY": lines.push(`circuit.ry(${q[1]}, ${pVal(op,"theta","py")}, control=${q[0]})`); break;
      case "CRZ": lines.push(`circuit.rz(${q[1]}, ${pVal(op,"theta","py")}, control=${q[0]})`); break;
      case "CP": lines.push(`circuit.cphaseshift(${qs}, ${pVal(op,"lambda","py")})`); break;
      case "CU": lines.push(`circuit.u(${q[1]}, ${pVal(op,"theta","py")}, ${pVal(op,"phi","py")}, ${pVal(op,"lambda","py")}, control=${q[0]})`); break;
      case "SWAP": lines.push(`circuit.swap(${qs})`); break;
      case "SSWAP":
        lines.push(`circuit.cnot(${q[1]}, ${q[0]}).v(${q[1]}, control=${q[0]}).cnot(${q[1]}, ${q[0]})  # √SWAP`);
        break;
      case "ISWAP": lines.push(`circuit.iswap(${qs})`); break;
      case "ISWAPDG":
        lines.push(`circuit.h(${q[1]}).cnot(${q[1]}, ${q[0]}).cnot(${q[0]}, ${q[1]}).h(${q[0]}).si(${q[1]}).si(${q[0]})  # iSWAP†`);
        break;
      case "DCX":
        lines.push(`circuit.cnot(${q[0]}, ${q[1]}).cnot(${q[1]}, ${q[0]})  # DCX`);
        break;
      case "ECR": lines.push(`circuit.ecr(${qs})`); break;
      case "RXX": lines.push(`circuit.xx(${qs}, ${pVal(op,"theta","py")})`); break;
      case "RYY": lines.push(`circuit.yy(${qs}, ${pVal(op,"theta","py")})`); break;
      case "RZZ": lines.push(`circuit.zz(${qs}, ${pVal(op,"theta","py")})`); break;
      case "RZX":
        lines.push(`circuit.h(${q[1]}).zz(${q[0]}, ${q[1]}, ${pVal(op,"theta","py")}).h(${q[1]})  # RZX`);
        break;
      case "CCX": lines.push(`circuit.ccnot(${qs})`); break;
      case "CCZ": lines.push(`circuit.z(${q[2]}, control=[${q[0]}, ${q[1]}])  # CCZ`); break;
      case "CSWAP": lines.push(`circuit.cswap(${qs})`); break;
      case "C3X": lines.push(`circuit.x(${q[3]}, control=[${q.slice(0,3).join(", ")}])  # C3X`); break;
      case "M": lines.push(`circuit.measure(${q[0]})`); break;
      case "RESET": lines.push(`# Note: mid-circuit reset on q[${q[0]}] is device-dependent in Amazon Braket`); break;
      case "BARRIER": lines.push("# --- barrier (use verbatim boxing on AWS QPUs if needed) ---"); break;
    }
  }

  lines.push("");
  lines.push("print(circuit)");
  lines.push("");
  lines.push("# Run locally (swap LocalSimulator() for AwsDevice(arn) to run on IonQ / Rigetti / IQM)");
  lines.push("device = LocalSimulator()");
  lines.push(`result = device.run(circuit, shots=${shots}).result()`);
  lines.push("print(result.measurement_counts)");
  return lines.join("\n");
}

/* ==================== 5. QUANTINUUM GUPPY (Python) ==================== */
function _guppyAngle(op, key, fallback = 0) {
  const rad = getParamVal(op, key, fallback);
  const guppyPiMap = [
    [0, "angle(0.0)"],
    [Math.PI / 8, "pi / 8"],
    [-Math.PI / 8, "-pi / 8"],
    [Math.PI / 6, "pi / 6"],
    [-Math.PI / 6, "-pi / 6"],
    [Math.PI / 4, "pi / 4"],
    [-Math.PI / 4, "-pi / 4"],
    [Math.PI / 3, "pi / 3"],
    [-Math.PI / 3, "-pi / 3"],
    [Math.PI / 2, "pi / 2"],
    [-Math.PI / 2, "-pi / 2"],
    [2 * Math.PI / 3, "2 * pi / 3"],
    [-2 * Math.PI / 3, "-2 * pi / 3"],
    [3 * Math.PI / 4, "3 * pi / 4"],
    [-3 * Math.PI / 4, "-3 * pi / 4"],
    [Math.PI, "pi"],
    [-Math.PI, "-pi"],
    [3 * Math.PI / 2, "3 * pi / 2"],
    [-3 * Math.PI / 2, "-3 * pi / 2"],
    [2 * Math.PI, "2 * pi"],
    [-2 * Math.PI, "-2 * pi"]
  ];
  for (const [val, expr] of guppyPiMap) {
    if (Math.abs(rad - val) < 1e-4) return expr;
  }
  const halfturns = rad / Math.PI;
  return `angle(${Number(halfturns.toFixed(6))})`;
}

function generateGuppy(nQubits, operations, shots = 1024) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const needsAngle = ops.some(o => GATE_DEFS[o.gate]?.params)
    || ["SY","SSWAP","CS","CSDG","CT","CSX","RXX","RYY","ECR","ISWAP","ISWAPDG"].some(g => used.has(g));

  const qImports = new Set(["qubit", "measure"]);
  if (used.has("H") || used.has("SX") || used.has("SXDG") || used.has("CSX") || used.has("SSWAP")
      || used.has("ISWAP") || used.has("ISWAPDG") || used.has("CRX") || used.has("RXX")
      || used.has("RZX") || used.has("ECR") || used.has("CCZ")) qImports.add("h");
  if (used.has("X") || used.has("ECR")) qImports.add("x");
  if (used.has("Y")) qImports.add("y");
  if (used.has("Z")) qImports.add("z");
  if (used.has("S") || used.has("SX") || used.has("ISWAP")) qImports.add("s");
  if (used.has("SDG") || used.has("SXDG") || used.has("ISWAPDG")) qImports.add("sdg");
  if (used.has("T")) qImports.add("t");
  if (used.has("TDG")) qImports.add("tdg");
  if (used.has("RX") || used.has("RYY")) qImports.add("rx");
  if (used.has("RY") || used.has("SY") || used.has("U2") || used.has("U3") || used.has("CRY") || used.has("CU")) qImports.add("ry");
  if (used.has("RZ") || used.has("P") || used.has("U1") || used.has("U2") || used.has("U3")
      || used.has("CP") || used.has("CS") || used.has("CSDG") || used.has("CT") || used.has("CSX")
      || used.has("SSWAP") || used.has("RXX") || used.has("RYY") || used.has("RZZ") || used.has("RZX")
      || used.has("ECR") || used.has("CU")) qImports.add("rz");
  if (used.has("CX") || used.has("SWAP") || used.has("CP") || used.has("CS") || used.has("CSDG")
      || used.has("CT") || used.has("CSX") || used.has("CRY") || used.has("CU") || used.has("SSWAP")
      || used.has("ISWAP") || used.has("ISWAPDG") || used.has("DCX") || used.has("RXX")
      || used.has("RYY") || used.has("RZZ") || used.has("RZX") || used.has("ECR") || used.has("CSWAP")) qImports.add("cx");
  if (used.has("CY")) qImports.add("cy");
  if (used.has("CZ")) qImports.add("cz");
  if (used.has("CH")) qImports.add("ch");
  if (used.has("CRZ") || used.has("CRX")) qImports.add("crz");
  if (used.has("CCX") || used.has("CCZ") || used.has("CSWAP") || used.has("C3X")) qImports.add("toffoli");
  if (used.has("RESET")) qImports.add("reset");

  const lines = [
    "from guppylang import guppy",
    "from guppylang.std.builtins import result"
  ];
  if (needsAngle) lines.push("from guppylang.std.angles import angle, pi");
  lines.push(`from guppylang.std.quantum import ${[...qImports].sort().join(", ")}`);
  lines.push("");

  // Inject minimal @guppy helper functions only when referenced
  const helper = (cond, body) => { if (cond) { lines.push(...body, ""); } };
  const needRzz = used.has("RZZ") || used.has("RXX") || used.has("RYY") || used.has("RZX") || used.has("ECR");
  const needRzx = used.has("RZX") || used.has("ECR");
  const needCp = used.has("CP") || used.has("CS") || used.has("CSDG") || used.has("CT") || used.has("CSX") || used.has("SSWAP");

  helper(used.has("SX"), [
    "@guppy",
    "def sx(q: qubit) -> None:",
    "    h(q); s(q); h(q)"
  ]);
  helper(used.has("SXDG"), [
    "@guppy",
    "def sxdg(q: qubit) -> None:",
    "    h(q); sdg(q); h(q)"
  ]);
  helper(used.has("U2") || used.has("U3"), [
    "@guppy",
    "def u3(q: qubit, theta: angle, phi: angle, lam: angle) -> None:",
    "    rz(q, lam); ry(q, theta); rz(q, phi)"
  ]);
  helper(needCp, [
    "@guppy",
    "def cp(ctrl: qubit, tgt: qubit, lam: angle) -> None:",
    "    rz(ctrl, lam / 2); rz(tgt, lam / 2)",
    "    cx(ctrl, tgt); rz(tgt, -lam / 2); cx(ctrl, tgt)"
  ]);
  helper(used.has("CU"), [
    "@guppy",
    "def cu(ctrl: qubit, tgt: qubit, theta: angle, phi: angle, lam: angle) -> None:",
    "    rz(tgt, (lam - phi) / 2)",
    "    cx(ctrl, tgt)",
    "    rz(tgt, -(phi + lam) / 2); ry(tgt, -theta / 2)",
    "    cx(ctrl, tgt)",
    "    ry(tgt, theta / 2); rz(tgt, phi)"
  ]);
  helper(used.has("SWAP"), [
    "@guppy",
    "def swap(a: qubit, b: qubit) -> None:",
    "    cx(a, b); cx(b, a); cx(a, b)"
  ]);
  helper(used.has("SSWAP"), [
    "@guppy",
    "def sswap(a: qubit, b: qubit) -> None:",
    "    cx(b, a); h(b); cp(a, b, pi / 2); h(b); cx(b, a)"
  ]);
  helper(used.has("ISWAP"), [
    "@guppy",
    "def iswap(a: qubit, b: qubit) -> None:",
    "    s(a); s(b); h(a); cx(a, b); cx(b, a); h(b)"
  ]);
  helper(used.has("ISWAPDG"), [
    "@guppy",
    "def iswapdg(a: qubit, b: qubit) -> None:",
    "    h(b); cx(b, a); cx(a, b); h(a); sdg(b); sdg(a)"
  ]);
  helper(needRzz, [
    "@guppy",
    "def rzz(a: qubit, b: qubit, theta: angle) -> None:",
    "    cx(a, b); rz(b, theta); cx(a, b)"
  ]);
  helper(needRzx, [
    "@guppy",
    "def rzx(a: qubit, b: qubit, theta: angle) -> None:",
    "    h(b); rzz(a, b, theta); h(b)"
  ]);
  helper(used.has("ECR"), [
    "@guppy",
    "def ecr(a: qubit, b: qubit) -> None:",
    "    rzx(a, b, pi / 4); x(a); rzx(a, b, -pi / 4)"
  ]);
  helper(used.has("C3X"), [
    "@guppy",
    "def c3x(c0: qubit, c1: qubit, c2: qubit, tgt: qubit) -> None:",
    "    anc = qubit()",
    "    toffoli(c0, c1, anc)",
    "    toffoli(anc, c2, tgt)",
    "    toffoli(c0, c1, anc)",
    "    anc.discard()"
  ]);

  lines.push("@guppy");
  lines.push("def main() -> None:");
  for (let i = 0; i < nQubits; i++) {
    lines.push(`    q${i} = qubit()`);
  }
  lines.push("");

  const measured = new Set();
  const ind = "    ";
  for (const op of ops) {
    const q = op.qubits;
    const qs = q.map(i => `q${i}`).join(", ");
    switch (op.gate) {
      case "I": lines.push(`${ind}# identity on q${q[0]}`); break;
      case "H": lines.push(`${ind}h(q${q[0]})`); break;
      case "X": lines.push(`${ind}x(q${q[0]})`); break;
      case "Y": lines.push(`${ind}y(q${q[0]})`); break;
      case "Z": lines.push(`${ind}z(q${q[0]})`); break;
      case "S": lines.push(`${ind}s(q${q[0]})`); break;
      case "SDG": lines.push(`${ind}sdg(q${q[0]})`); break;
      case "SX": lines.push(`${ind}sx(q${q[0]})`); break;
      case "SXDG": lines.push(`${ind}sxdg(q${q[0]})`); break;
      case "SY": lines.push(`${ind}ry(q${q[0]}, pi / 2)  # √Y up to global phase`); break;
      case "T": lines.push(`${ind}t(q${q[0]})`); break;
      case "TDG": lines.push(`${ind}tdg(q${q[0]})`); break;
      case "RX": lines.push(`${ind}rx(q${q[0]}, ${_guppyAngle(op, "theta")})`); break;
      case "RY": lines.push(`${ind}ry(q${q[0]}, ${_guppyAngle(op, "theta")})`); break;
      case "RZ": lines.push(`${ind}rz(q${q[0]}, ${_guppyAngle(op, "theta")})`); break;
      case "P":
      case "U1": lines.push(`${ind}rz(q${q[0]}, ${_guppyAngle(op, "lambda")})  # P(λ) up to global phase`); break;
      case "U2": lines.push(`${ind}u3(q${q[0]}, pi / 2, ${_guppyAngle(op, "phi")}, ${_guppyAngle(op, "lambda")})`); break;
      case "U3": lines.push(`${ind}u3(q${q[0]}, ${_guppyAngle(op, "theta")}, ${_guppyAngle(op, "phi")}, ${_guppyAngle(op, "lambda")})`); break;
      case "CX": lines.push(`${ind}cx(${qs})`); break;
      case "CY": lines.push(`${ind}cy(${qs})`); break;
      case "CZ": lines.push(`${ind}cz(${qs})`); break;
      case "CH": lines.push(`${ind}ch(${qs})`); break;
      case "CS": lines.push(`${ind}cp(${qs}, pi / 2)`); break;
      case "CSDG": lines.push(`${ind}cp(${qs}, -pi / 2)`); break;
      case "CT": lines.push(`${ind}cp(${qs}, pi / 4)`); break;
      case "CSX": lines.push(`${ind}h(q${q[1]}); cp(${qs}, pi / 2); h(q${q[1]})`); break;
      case "CRX": lines.push(`${ind}h(q${q[1]}); crz(${qs}, ${_guppyAngle(op, "theta")}); h(q${q[1]})`); break;
      case "CRY": lines.push(`${ind}ry(q${q[1]}, ${_guppyAngle(op, "theta")} / 2); cx(${qs}); ry(q${q[1]}, -(${_guppyAngle(op, "theta")}) / 2); cx(${qs})`); break;
      case "CRZ": lines.push(`${ind}crz(${qs}, ${_guppyAngle(op, "theta")})`); break;
      case "CP": lines.push(`${ind}cp(${qs}, ${_guppyAngle(op, "lambda")})`); break;
      case "CU": lines.push(`${ind}cu(${qs}, ${_guppyAngle(op, "theta")}, ${_guppyAngle(op, "phi")}, ${_guppyAngle(op, "lambda")})`); break;
      case "SWAP": lines.push(`${ind}swap(${qs})`); break;
      case "SSWAP": lines.push(`${ind}sswap(${qs})`); break;
      case "ISWAP": lines.push(`${ind}iswap(${qs})`); break;
      case "ISWAPDG": lines.push(`${ind}iswapdg(${qs})`); break;
      case "DCX": lines.push(`${ind}cx(q${q[0]}, q${q[1]}); cx(q${q[1]}, q${q[0]})`); break;
      case "ECR": lines.push(`${ind}ecr(${qs})`); break;
      case "RXX": lines.push(`${ind}h(q${q[0]}); h(q${q[1]}); rzz(${qs}, ${_guppyAngle(op, "theta")}); h(q${q[0]}); h(q${q[1]})`); break;
      case "RYY": lines.push(`${ind}rx(q${q[0]}, pi / 2); rx(q${q[1]}, pi / 2); rzz(${qs}, ${_guppyAngle(op, "theta")}); rx(q${q[0]}, -pi / 2); rx(q${q[1]}, -pi / 2)`); break;
      case "RZZ": lines.push(`${ind}rzz(${qs}, ${_guppyAngle(op, "theta")})`); break;
      case "RZX": lines.push(`${ind}rzx(${qs}, ${_guppyAngle(op, "theta")})`); break;
      case "CCX": lines.push(`${ind}toffoli(${qs})`); break;
      case "CCZ": lines.push(`${ind}h(q${q[2]}); toffoli(${qs}); h(q${q[2]})`); break;
      case "CSWAP": lines.push(`${ind}cx(q${q[2]}, q${q[1]}); toffoli(${qs}); cx(q${q[2]}, q${q[1]})`); break;
      case "C3X": lines.push(`${ind}c3x(${qs})`); break;
      case "M":
        if (!measured.has(q[0])) {
          lines.push(`${ind}result("q${q[0]}", measure(q${q[0]}))`);
          measured.add(q[0]);
        }
        break;
      case "RESET": lines.push(`${ind}reset(q${q[0]})`); break;
      case "BARRIER": lines.push(`${ind}# barrier`); break;
    }
  }

  // Consume any remaining unmeasured linear qubits so Guppy type-checks cleanly
  const unmeasured = [];
  for (let i = 0; i < nQubits; i++) {
    if (!measured.has(i)) unmeasured.push(i);
  }
  if (unmeasured.length) {
    lines.push("");
    if (measured.size === 0) lines.push(`${ind}# Measure all qubits (consumes linear qubit values)`);
    else lines.push(`${ind}# Measure remaining qubits (linear ownership requires consuming every qubit)`);
    unmeasured.forEach(i => lines.push(`${ind}result("q${i}", measure(q${i}))`));
  }

  lines.push("");
  lines.push("# Run locally on Quantinuum's Selene emulator (pip install guppylang)");
  const emQubits = used.has("C3X") ? nQubits + 1 : nQubits;
  lines.push(`em_result = main.emulator(n_qubits=${emQubits}).with_shots(${shots}).run()`);
  lines.push("print(em_result)");
  return lines.join("\n");
}

/* ==================== 6. OPENQASM 2.0 ==================== */
function generateQASM2(nQubits, operations) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const lines = [
    "OPENQASM 2.0;",
    'include "qelib1.inc";',
    ""
  ];

  // Minimal custom gate definitions for non-qelib1 gates
  if (used.has("ISWAP")) lines.push("gate iswap a, b { s a; s b; h a; cx a, b; cx b, a; h b; }");
  if (used.has("ISWAPDG")) lines.push("gate iswapdg a, b { h b; cx b, a; cx a, b; h a; sdg b; sdg a; }");
  if (used.has("DCX")) lines.push("gate dcx a, b { cx a, b; cx b, a; }");
  if (used.has("RXX")) lines.push("gate rxx(theta) a, b { h a; h b; cx a, b; rz(theta) b; cx a, b; h a; h b; }");
  if (used.has("RYY")) lines.push("gate ryy(theta) a, b { rx(pi/2) a; rx(pi/2) b; cx a, b; rz(theta) b; cx a, b; rx(-pi/2) a; rx(-pi/2) b; }");
  if (used.has("RZZ")) lines.push("gate rzz(theta) a, b { cx a, b; rz(theta) b; cx a, b; }");
  if (used.has("RZX")) lines.push("gate rzx(theta) a, b { h b; cx a, b; rz(theta) b; cx a, b; h b; }");
  if (used.has("ECR")) lines.push("gate ecr a, b { rzx(pi/4) a, b; x a; rzx(-pi/4) a, b; }");
  if (used.has("CS")) lines.push("gate cs a, b { cp(pi/2) a, b; }");
  if (used.has("CSDG")) lines.push("gate csdg a, b { cp(-pi/2) a, b; }");
  if (used.has("CT")) lines.push("gate ct a, b { cp(pi/4) a, b; }");
  if (used.has("CCZ")) lines.push("gate ccz a, b, c { h c; ccx a, b, c; h c; }");
  if (lines[lines.length - 1] !== "") lines.push("");

  lines.push(`qreg q[${nQubits}];`);
  lines.push(`creg c[${nQubits}];`);
  lines.push("");

  const hasMeasure = used.has("M");
  for (const op of ops) {
    const qs = op.qubits.map(i => `q[${i}]`).join(", ");
    switch (op.gate) {
      case "I": lines.push(`id ${qs};`); break;
      case "H": lines.push(`h ${qs};`); break;
      case "X": lines.push(`x ${qs};`); break;
      case "Y": lines.push(`y ${qs};`); break;
      case "Z": lines.push(`z ${qs};`); break;
      case "S": lines.push(`s ${qs};`); break;
      case "SDG": lines.push(`sdg ${qs};`); break;
      case "SX": lines.push(`sx ${qs};`); break;
      case "SXDG": lines.push(`sxdg ${qs};`); break;
      case "SY": lines.push(`ry(pi/2) ${qs};`); break;
      case "T": lines.push(`t ${qs};`); break;
      case "TDG": lines.push(`tdg ${qs};`); break;
      case "RX": lines.push(`rx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RY": lines.push(`ry(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RZ": lines.push(`rz(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "P": lines.push(`p(${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "U1": lines.push(`u1(${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "U2": lines.push(`u2(${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "U3": lines.push(`u3(${pVal(op,"theta","qasm")}, ${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "CX": lines.push(`cx ${qs};`); break;
      case "CY": lines.push(`cy ${qs};`); break;
      case "CZ": lines.push(`cz ${qs};`); break;
      case "CH": lines.push(`ch ${qs};`); break;
      case "CS": lines.push(`cs ${qs};`); break;
      case "CSDG": lines.push(`csdg ${qs};`); break;
      case "CT": lines.push(`ct ${qs};`); break;
      case "CSX": lines.push(`csx ${qs};`); break;
      case "CRX": lines.push(`crx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CRY": lines.push(`cry(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CRZ": lines.push(`crz(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CP": lines.push(`cp(${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "CU": lines.push(`cu(${pVal(op,"theta","qasm")}, ${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}, 0) ${qs};`); break;
      case "SWAP": lines.push(`swap ${qs};`); break;
      case "SSWAP": lines.push(`// √SWAP on ${qs}\ncx q[${op.qubits[1]}], q[${op.qubits[0]}]; csx ${qs}; cx q[${op.qubits[1]}], q[${op.qubits[0]}];`); break;
      case "ISWAP": lines.push(`iswap ${qs};`); break;
      case "ISWAPDG": lines.push(`iswapdg ${qs};`); break;
      case "DCX": lines.push(`dcx ${qs};`); break;
      case "ECR": lines.push(`ecr ${qs};`); break;
      case "RXX": lines.push(`rxx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RYY": lines.push(`ryy(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RZZ": lines.push(`rzz(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RZX": lines.push(`rzx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CCX": lines.push(`ccx ${qs};`); break;
      case "CCZ": lines.push(`ccz ${qs};`); break;
      case "CSWAP": lines.push(`cswap ${qs};`); break;
      case "C3X": lines.push(`// C3X (mcx)\nctrl(3) @ x ${qs};`); break;
      case "M": lines.push(`measure q[${op.qubits[0]}] -> c[${op.qubits[0]}];`); break;
      case "RESET": lines.push(`reset ${qs};`); break;
      case "BARRIER": lines.push("barrier q;"); break;
    }
  }

  if (!hasMeasure) {
    lines.push("");
    lines.push("measure q -> c;");
  }
  return lines.join("\n");
}

/* ==================== 5. OPENQASM 3.0 ==================== */
function generateQASM3(nQubits, operations) {
  const ops = sortedOps(operations);
  const used = new Set(ops.map(o => o.gate));
  const lines = [
    "OPENQASM 3.0;",
    'include "stdgates.inc";',
    "",
    `qubit[${nQubits}] q;`,
    `bit[${nQubits}] c;`,
    ""
  ];

  const hasMeasure = used.has("M");
  for (const op of ops) {
    const qs = op.qubits.map(i => `q[${i}]`).join(", ");
    switch (op.gate) {
      case "I": lines.push(`id ${qs};`); break;
      case "H": lines.push(`h ${qs};`); break;
      case "X": lines.push(`x ${qs};`); break;
      case "Y": lines.push(`y ${qs};`); break;
      case "Z": lines.push(`z ${qs};`); break;
      case "S": lines.push(`s ${qs};`); break;
      case "SDG": lines.push(`sdg ${qs};`); break;
      case "SX": lines.push(`sx ${qs};`); break;
      case "SXDG": lines.push(`inv @ sx ${qs};`); break;
      case "SY": lines.push(`ry(pi/2) ${qs};`); break;
      case "T": lines.push(`t ${qs};`); break;
      case "TDG": lines.push(`tdg ${qs};`); break;
      case "RX": lines.push(`rx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RY": lines.push(`ry(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "RZ": lines.push(`rz(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "P":
      case "U1": lines.push(`p(${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "U2": lines.push(`u2(${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "U3": lines.push(`U(${pVal(op,"theta","qasm")}, ${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "CX": lines.push(`cx ${qs};`); break;
      case "CY": lines.push(`cy ${qs};`); break;
      case "CZ": lines.push(`cz ${qs};`); break;
      case "CH": lines.push(`ch ${qs};`); break;
      case "CS": lines.push(`ctrl @ s ${qs};`); break;
      case "CSDG": lines.push(`ctrl @ sdg ${qs};`); break;
      case "CT": lines.push(`ctrl @ t ${qs};`); break;
      case "CSX": lines.push(`ctrl @ sx ${qs};`); break;
      case "CRX": lines.push(`crx(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CRY": lines.push(`cry(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CRZ": lines.push(`crz(${pVal(op,"theta","qasm")}) ${qs};`); break;
      case "CP": lines.push(`cp(${pVal(op,"lambda","qasm")}) ${qs};`); break;
      case "CU": lines.push(`cu(${pVal(op,"theta","qasm")}, ${pVal(op,"phi","qasm")}, ${pVal(op,"lambda","qasm")}, 0) ${qs};`); break;
      case "SWAP": lines.push(`swap ${qs};`); break;
      case "SSWAP": lines.push(`pow(0.5) @ swap ${qs};`); break;
      case "ISWAP": lines.push(`// iSWAP\ns q[${op.qubits[0]}]; s q[${op.qubits[1]}]; h q[${op.qubits[0]}]; cx ${qs}; cx q[${op.qubits[1]}], q[${op.qubits[0]}]; h q[${op.qubits[1]}];`); break;
      case "ISWAPDG": lines.push(`// iSWAP†\nh q[${op.qubits[1]}]; cx q[${op.qubits[1]}], q[${op.qubits[0]}]; cx ${qs}; h q[${op.qubits[0]}]; sdg q[${op.qubits[1]}]; sdg q[${op.qubits[0]}];`); break;
      case "DCX": lines.push(`cx ${qs}; cx q[${op.qubits[1]}], q[${op.qubits[0]}]; // DCX`); break;
      case "ECR": lines.push(`// ECR\nh q[${op.qubits[1]}]; cx ${qs}; rz(pi/4) q[${op.qubits[1]}]; cx ${qs}; x q[${op.qubits[0]}]; cx ${qs}; rz(-pi/4) q[${op.qubits[1]}]; cx ${qs}; h q[${op.qubits[1]}];`); break;
      case "RXX": lines.push(`h q[${op.qubits[0]}]; h q[${op.qubits[1]}]; cx ${qs}; rz(${pVal(op,"theta","qasm")}) q[${op.qubits[1]}]; cx ${qs}; h q[${op.qubits[0]}]; h q[${op.qubits[1]}];`); break;
      case "RYY": lines.push(`rx(pi/2) q[${op.qubits[0]}]; rx(pi/2) q[${op.qubits[1]}]; cx ${qs}; rz(${pVal(op,"theta","qasm")}) q[${op.qubits[1]}]; cx ${qs}; rx(-pi/2) q[${op.qubits[0]}]; rx(-pi/2) q[${op.qubits[1]}];`); break;
      case "RZZ": lines.push(`cx ${qs}; rz(${pVal(op,"theta","qasm")}) q[${op.qubits[1]}]; cx ${qs};`); break;
      case "RZX": lines.push(`h q[${op.qubits[1]}]; cx ${qs}; rz(${pVal(op,"theta","qasm")}) q[${op.qubits[1]}]; cx ${qs}; h q[${op.qubits[1]}];`); break;
      case "CCX": lines.push(`ccx ${qs};`); break;
      case "CCZ": lines.push(`ctrl(2) @ z ${qs};`); break;
      case "CSWAP": lines.push(`cswap ${qs};`); break;
      case "C3X": lines.push(`ctrl(3) @ x ${qs};`); break;
      case "M": lines.push(`c[${op.qubits[0]}] = measure q[${op.qubits[0]}];`); break;
      case "RESET": lines.push(`reset ${qs};`); break;
      case "BARRIER": lines.push("barrier q;"); break;
    }
  }

  if (!hasMeasure) {
    lines.push("");
    lines.push("c = measure q;");
  }
  return lines.join("\n");
}

/* ==================== SAFE SYNTAX HIGHLIGHTER ==================== */
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightCode(code, lang) {
  const escaped = escapeHtml(code);
  const rules = {
    python: /(#[^\n]*)|(".*?"|'.*?')|\b(from|import|def|return|print|for|in|as|None)\b|(@guppy)\b|\b(QuantumCircuit|StatevectorSampler|CSGate|CSdgGate|TGate|ZGate|SwapGate|iSwapGate|Circuit|LocalSimulator|AwsDevice|np|cirq|LineQubit|MatrixGate|ZPowGate|CZPowGate|Simulator|complex|guppy|qubit|angle|result|measure|reset|discard|toffoli|pi|emulator|with_shots)\b|\b(\d+(?:\.\d+)?j?)\b/g,
    qsharp: /(\/\/[^\n]*)|(".*?")|\b(namespace|import|operation|use|mutable|set|return|is|Adj|Ctl|Double|Qubit|Unit|Result|Zero|One|size)\b|(@EntryPoint\(\))|\b(Controlled|Adjoint|PI|Reset|ResetAll|MResetEachZ|M|CNOT|CCNOT|SWAP|SqrtSwap|ISwap|DCX|ECR|Rxx|Ryy|Rzz|Rzx|SX|SXAdj|SY|U3|Rx|Ry|Rz|R1|H|X|Y|Z|S|T|I)\b|\b(\d+(?:\.\d+)?)\b/g,
    qasm: /(\/\/[^\n]*)|(".*?")|\b(OPENQASM|include|qreg|creg|qubit|bit|gate|measure|reset|barrier|ctrl|inv|pow)\b|\b(pi)\b|\b(\d+(?:\.\d+)?)\b/g
  };
  const re = rules[lang] || rules.python;
  return escaped.replace(re, (match, ...groups) => {
    if (lang === "python") {
      if (groups[0]) return `<span class="tok-com">${match}</span>`;
      if (groups[1]) return `<span class="tok-str">${match}</span>`;
      if (groups[2]) return `<span class="tok-kw">${match}</span>`;
      if (groups[3]) return `<span class="tok-dec">${match}</span>`;
      if (groups[4]) return `<span class="tok-type">${match}</span>`;
      if (groups[5]) return `<span class="tok-num">${match}</span>`;
    } else if (lang === "qsharp") {
      if (groups[0]) return `<span class="tok-com">${match}</span>`;
      if (groups[1]) return `<span class="tok-str">${match}</span>`;
      if (groups[2]) return `<span class="tok-kw">${match}</span>`;
      if (groups[3]) return `<span class="tok-dec">${match}</span>`;
      if (groups[4]) return `<span class="tok-type">${match}</span>`;
      if (groups[5]) return `<span class="tok-num">${match}</span>`;
    } else {
      if (groups[0]) return `<span class="tok-com">${match}</span>`;
      if (groups[1]) return `<span class="tok-str">${match}</span>`;
      if (groups[2]) return `<span class="tok-kw">${match}</span>`;
      if (groups[3]) return `<span class="tok-type">${match}</span>`;
      if (groups[4]) return `<span class="tok-num">${match}</span>`;
    }
    return match;
  });
}

if (typeof module !== "undefined") {
  module.exports = { generateQiskit, generateCirq, generateQSharp, generateBraket, generateGuppy, generateQASM2, generateQASM3 };
}
