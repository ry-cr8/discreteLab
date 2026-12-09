"use strict";
const $ = (id) => document.getElementById(id);
const html = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const fmt = (x) => html(String(x));
const sequence = (items) =>
  '<ol class="steps">' +
  items.map((x) => "<li>" + html(String(x)) + "</li>").join("") +
  "</ol>";
const table = (headers, rows) =>
  '<div class="table-scroll"><table><thead><tr>' +
  headers.map((h) => "<th>" + html(h) + "</th>").join("") +
  "</tr></thead><tbody>" +
  rows
    .map(
      (row) =>
        "<tr>" +
        row.map((c) => "<td>" + html(String(c)) + "</td>").join("") +
        "</tr>",
    )
    .join("") +
  "</tbody></table></div>";
function result(id, content, kind = "") {
  const el = $(id);
  el.className = "result " + kind;
  el.innerHTML = content;
}
function fail(id, err) {
  result(
    id,
    "<h3>Check your input</h3><p>" + html(err.message || String(err)) + "</p>",
    "error",
  );
}
function go(id) {
  const section = document.getElementById(id);
  if (!section) return;
  document
    .querySelectorAll(".view")
    .forEach((x) => x.classList.toggle("active", x.id === id));
  document.querySelectorAll(".nav-btn").forEach((x) => {
    const active = x.dataset.view === id;
    x.classList.toggle("active", active);
    if (active) x.setAttribute("aria-current", "page");
    else x.removeAttribute("aria-current");
  });
  const nav = document.querySelector('.nav-btn[data-view="' + id + '"]');
  document.getElementById("currentPage").textContent = nav
    ? nav.querySelector("span").textContent
    : "Overview";
  if (location.hash !== "#" + id) {
    try {
      history.replaceState(null, "", "#" + id);
    } catch (e) {
      /* some browsers block history updates on file:// pages */
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document
  .querySelectorAll(".nav-btn")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.view)));
document
  .querySelectorAll("[data-go]")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
const hashTarget = () => location.hash.slice(1);
window.addEventListener("hashchange", () => {
  if (document.getElementById(hashTarget())) go(hashTarget());
});
if (hashTarget() && document.getElementById(hashTarget())) go(hashTarget());

// MODULE 1: SET OPERATIONS
const parseSet = (text) => {
  let t = text.trim();
  if (t === "∅") t = "";
  // Math notation such as {1, 2, 3} or {} is accepted; the braces are removed.
  const wrapped = t.match(/^\{([^{}]*)\}$/);
  if (wrapped) t = wrapped[1].trim();
  const items = t
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const x of items) {
    if (/[\s;(){}\[\]]/.test(x))
      throw Error(
        "Separate set elements with commas only, for example 1, 2, 3. Problem near: " +
          x,
      );
  }
  return [...new Set(items)];
};
const setFormat = (arr) =>
  arr.length ? "{ " + arr.map(fmt).join(", ") + " }" : "∅";
function runSet(op) {
  const rawA = $("setA").value.trim(),
    rawB = $("setB").value.trim();
  if (!rawA || (op !== "power" && !rawB))
    throw Error(
      "Please enter the required set values. For an empty set, type ∅.",
    );
  const a = parseSet(rawA === "∅" ? "" : rawA),
    b = parseSet(rawB === "∅" ? "" : rawB),
    bs = new Set(b),
    as = new Set(a);
  let title = "",
    answer = "",
    details = "";
  if (op === "union") {
    title = "Union (A ∪ B)";
    answer = setFormat([...new Set([...a, ...b])]);
    details = "Combine all elements from A and B, then remove duplicates.";
  }
  if (op === "intersection") {
    title = "Intersection (A ∩ B)";
    answer = setFormat(a.filter((x) => bs.has(x)));
    details = "Keep only elements that appear in both A and B.";
  }
  if (op === "ab") {
    title = "Difference (A − B)";
    answer = setFormat(a.filter((x) => !bs.has(x)));
    details = "Keep the elements in A that are not in B.";
  }
  if (op === "ba") {
    title = "Difference (B − A)";
    answer = setFormat(b.filter((x) => !as.has(x)));
    details = "Keep the elements in B that are not in A.";
  }
  if (op === "subset") {
    title = "Subset Check";
    answer =
      (a.every((x) => bs.has(x)) ? "A ⊆ B: TRUE" : "A ⊆ B: FALSE") +
      " • " +
      (b.every((x) => as.has(x)) ? "B ⊆ A: TRUE" : "B ⊆ A: FALSE");
    details =
      "Check whether every element in one set also belongs to the other set.";
  }
  if (op === "power") {
    if (a.length > 8)
      throw Error(
        "Power sets are limited to 8 elements (maximum 256 subsets).",
      );
    title = "Power Set of A";
    const subs = [[]];
    for (const item of a) {
      for (const old of [...subs]) subs.push([...old, item]);
    }
    answer = "|P(A)| = 2^" + a.length + " = " + subs.length;
    details =
      '<div class="small">' +
      subs.map((s) => setFormat(s)).join(" &nbsp; ") +
      "</div>";
    result(
      "setResult",
      "<h3>" +
        title +
        '</h3><div class="big-answer">' +
        answer +
        "</div><p>All possible subsets, including the empty set:</p>" +
        details,
      "success",
    );
    return;
  }
  result(
    "setResult",
    "<h3>" +
      title +
      "</h3><p><strong>A = </strong>" +
      setFormat(a) +
      " &nbsp; <strong>B = </strong>" +
      setFormat(b) +
      '</p><div class="big-answer">' +
      answer +
      "</div><p>" +
      details +
      "</p>",
    "success",
  );
}
document.querySelectorAll("[data-set]").forEach((b) =>
  b.addEventListener("click", () => {
    try {
      runSet(b.dataset.set);
    } catch (e) {
      fail("setResult", e);
    }
  }),
);

// MODULE 2: MATHEMATICAL ALGORITHMS
function integer(id, name) {
  const raw = $(id).value.trim();
  if (!/^-?\d+$/.test(raw)) throw Error(name + " must be a whole number.");
  const n = Number(raw);
  if (!Number.isSafeInteger(n)) throw Error(name + " must be a safe integer.");
  return n;
}
function euclid(a, b) {
  let x = Math.abs(a),
    y = Math.abs(b),
    steps = [];
  while (y !== 0) {
    const rem = x % y;
    steps.push(x + " = " + y + " × " + Math.floor(x / y) + " + " + rem);
    [x, y] = [y, rem];
  }
  return { value: x, steps };
}
function runMath(op) {
  const a = integer("mathA", "First number");
  let title = "",
    answer = "",
    steps = [];
  if (op === "gcd" || op === "lcm") {
    const b = integer("mathB", "Second number"),
      g = euclid(a, b);
    if (op === "gcd") {
      title = "Greatest Common Divisor";
      answer = "GCD(" + a + ", " + b + ") = " + g.value;
      steps = g.steps.length
        ? g.steps
        : [
            "The second number is 0, so the GCD is the absolute value of the first number.",
          ];
      if (a === 0 && b === 0) {
        answer = "GCD(0, 0) is undefined";
        steps = ["No greatest common divisor is defined for two zeros."];
      }
    } else {
      title = "Least Common Multiple";
      const l = a === 0 || b === 0 ? 0 : Math.abs((a / g.value) * b);
      if (!Number.isSafeInteger(l))
        throw Error("LCM exceeds the safe integer range; try smaller values.");
      answer = "LCM(" + a + ", " + b + ") = " + l;
      steps =
        a === 0 || b === 0
          ? ["At least one input is 0, so the LCM is 0."]
          : [
              ...g.steps,
              "GCD = " + g.value,
              "LCM(a, b) = |(a ÷ GCD) × b|",
              "LCM = " + l,
            ];
    }
  } else if (op === "factorial") {
    if (a < 0 || a > 200)
      throw Error("Factorial requires an integer from 0 to 200.");
    title = "Factorial";
    let product = 1n;
    for (let i = 1; i <= a; i++) {
      product *= BigInt(i);
      if (a <= 15) steps.push(i + "! = " + product.toString());
    }
    answer = a + "! = " + product.toLocaleString("en-US");
    if (a === 0) steps = ["By definition, 0! = 1."];
    if (a > 15)
      steps = [
        "Multiply all integers from 1 through " + a + ".",
        "BigInt is used to give the exact integer result.",
        "For a large input, individual multiplications are omitted.",
      ];
  } else if (op === "prime") {
    if (Math.abs(a) > 1000000000)
      throw Error(
        "For the demo, prime checking is limited to numbers between -1,000,000,000 and 1,000,000,000.",
      );
    title = "Prime Number Checker";
    if (a < 2) {
      answer = a + " is NOT PRIME";
      steps = ["Prime numbers must be positive integers greater than 1."];
    } else {
      let divisor = 0;
      for (let d = 2; d * d <= a; d++) {
        if (steps.length < 30)
          steps.push(a + " ÷ " + d + " → remainder " + (a % d));
        if (a % d === 0) {
          divisor = d;
          break;
        }
      }
      answer = a + (divisor ? " is NOT PRIME" : " is PRIME");
      if (divisor)
        steps.push(divisor + " divides " + a + " evenly, so it is not prime.");
      else steps.push("No divisor from 2 through floor(√" + a + ") was found.");
    }
  }
  result(
    "mathResult",
    "<h3>" +
      title +
      '</h3><div class="big-answer">' +
      html(answer) +
      '</div><h3 class="mt">Step-by-step solution</h3>' +
      sequence(steps),
    "success",
  );
}
document.querySelectorAll("[data-math]").forEach((b) =>
  b.addEventListener("click", () => {
    try {
      runMath(b.dataset.math);
    } catch (e) {
      fail("mathResult", e);
    }
  }),
);

// MODULE 3: LOGIC AND BOOLEAN ALGEBRA
// Precedence (highest to lowest): NOT, AND, OR, implication, equivalence.
function tokenize(text) {
  const tokens = [];
  let rest = text.trim();
  while (rest) {
    const space = rest.match(/^\s+/);
    if (space) {
      rest = rest.slice(space[0].length);
      continue;
    }
    const m = rest.match(
      /^(<->|<=>|↔|->|=>|→|&&|\|\||\bAND\b|\bOR\b|\bNOT\b|\bTRUE\b|\bFALSE\b|[()!¬~&∧|∨]|\b[01]\b|[A-Z]\b)/i,
    );
    if (!m) throw Error("Unexpected symbol near: " + rest.slice(0, 15));
    let s = m[0].toUpperCase();
    const aliases = {
      "<=>": "IFF",
      "<->": "IFF",
      "↔": "IFF",
      "->": "IMPLIES",
      "=>": "IMPLIES",
      "→": "IMPLIES",
      "&&": "AND",
      "&": "AND",
      "∧": "AND",
      "||": "OR",
      "|": "OR",
      "∨": "OR",
      "!": "NOT",
      "¬": "NOT",
      "~": "NOT",
    };
    tokens.push(aliases[s] || s);
    rest = rest.slice(m[0].length);
  }
  return tokens;
}
function parseLogic(source) {
  const t = tokenize(source);
  if (!t.length) throw Error("Enter a logic expression.");
  let i = 0;
  const peek = () => t[i],
    eat = (v) => {
      if (peek() === v) {
        i++;
        return true;
      }
      return false;
    };
  function atom() {
    if (eat("NOT")) return { op: "NOT", a: atom() };
    if (eat("(")) {
      const e = iff();
      if (!eat(")")) throw Error("A closing parenthesis is missing.");
      return e;
    }
    let v = peek();
    if (v === "TRUE" || v === "FALSE" || v === "1" || v === "0") {
      i++;
      return { op: "CONST", v: v === "TRUE" || v === "1" };
    }
    if (v && /^[A-Z]$/.test(v)) {
      i++;
      return { op: "VAR", v };
    }
    throw Error("Expected a variable, constant, NOT, or parenthesis.");
  }
  function and() {
    let x = atom();
    while (eat("AND")) x = { op: "AND", a: x, b: atom() };
    return x;
  }
  function or() {
    let x = and();
    while (eat("OR")) x = { op: "OR", a: x, b: and() };
    return x;
  }
  function implies() {
    const x = or();
    return eat("IMPLIES") ? { op: "IMPLIES", a: x, b: implies() } : x;
  }
  function iff() {
    let x = implies();
    while (eat("IFF")) x = { op: "IFF", a: x, b: implies() };
    return x;
  }
  const tree = iff();
  if (i !== t.length)
    throw Error("Unexpected part of expression: " + t.slice(i).join(" "));
  return tree;
}
function variables(node) {
  if (node.op === "VAR") return [node.v];
  if (node.op === "CONST") return [];
  return [...variables(node.a), ...(node.b ? variables(node.b) : [])];
}
function evaluate(node, values) {
  switch (node.op) {
    case "VAR":
      return values[node.v];
    case "CONST":
      return node.v;
    case "NOT":
      return !evaluate(node.a, values);
    case "AND":
      return evaluate(node.a, values) && evaluate(node.b, values);
    case "OR":
      return evaluate(node.a, values) || evaluate(node.b, values);
    case "IMPLIES":
      return !evaluate(node.a, values) || evaluate(node.b, values);
    case "IFF":
      return evaluate(node.a, values) === evaluate(node.b, values);
  }
}
const TF = (n) => (n ? "T" : "F");
function runLogic(compare) {
  const expr1 = $("logicA").value,
    expr2 = $("logicB").value,
    tree1 = parseLogic(expr1),
    tree2 = compare ? parseLogic(expr2) : null;
  const vars = [
    ...new Set([...variables(tree1), ...(tree2 ? variables(tree2) : [])]),
  ].sort();
  if (vars.length > 5)
    throw Error(
      "Use at most five distinct variables for a readable truth table.",
    );
  const rows = [],
    counter = [];
  for (let index = 0; index < 2 ** vars.length; index++) {
    const values = {};
    vars.forEach(
      (v, j) => (values[v] = Boolean((index >> (vars.length - j - 1)) & 1)),
    );
    const a = evaluate(tree1, values),
      b = tree2 ? evaluate(tree2, values) : undefined;
    rows.push([
      ...vars.map((v) => TF(values[v])),
      TF(a),
      ...(compare ? [TF(b), TF(a === b)] : []),
    ]);
    if (compare && a !== b)
      counter.push(
        vars.map((v) => v + "=" + TF(values[v])).join(", ") || "(no variables)",
      );
  }
  const headings = [...vars, expr1, ...(compare ? [expr2, "Same?"] : [])];
  const verdict = compare
    ? counter.length
      ? '<div class="big-answer is-bad">NOT EQUIVALENT</div><p>Counterexample: ' +
        html(counter[0]) +
        "</p>"
      : '<div class="big-answer">LOGICALLY EQUIVALENT</div><p>Both expressions have the same output for every row.</p>'
    : "<p>Each row represents one possible assignment of truth values.</p>";
  result(
    "logicResult",
    "<h3>" +
      (compare ? "Logical Equivalence" : "Truth Table") +
      "</h3>" +
      verdict +
      table(headings, rows),
    "success",
  );
}
$("truthBtn").addEventListener("click", () => {
  try {
    runLogic(false);
  } catch (e) {
    fail("logicResult", e);
  }
});
$("equivBtn").addEventListener("click", () => {
  try {
    runLogic(true);
  } catch (e) {
    fail("logicResult", e);
  }
});

// MODULE 4: SORTING AND SEARCHING
const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;
function numbers() {
  const raw = $("sortNumbers").value.trim();
  if (!raw) throw Error("Enter at least one number.");
  const parts = raw.split(",");
  if (parts.length > 20)
    throw Error("Use no more than 20 numbers for the visualization.");
  return parts.map((s) => {
    const t = s.trim();
    if (!DECIMAL.test(t) || !Number.isFinite(Number(t)))
      throw Error("Each array element must be a valid number.");
    return Number(t);
  });
}
function drawBars(arr) {
  const el = $("sortBars");
  el.replaceChildren();
  const sizes = arr.map((x) => Math.abs(x)),
    max = Math.max(...sizes, 1);
  for (const x of arr) {
    const wrap = document.createElement("div");
    wrap.className = "bar-wrap";
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = Math.max(7, (Math.abs(x) / max) * 108) + "px";
    const label = document.createElement("span");
    label.className = "bar-label";
    label.textContent = x;
    wrap.append(bar, label);
    el.append(wrap);
  }
}
function runSort(op) {
  const original = numbers(),
    a = [...original],
    steps = [];
  let title = "",
    answer = "";
  if (op === "bubble") {
    title = "Bubble Sort";
    let comparisons = 0,
      swaps = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let changed = false;
      for (let j = 0; j < a.length - 1 - i; j++) {
        comparisons++;
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          changed = true;
          swaps++;
        }
      }
      steps.push("Pass " + (i + 1) + ": [" + a.join(", ") + "]");
      if (!changed) break;
    }
    answer = "Sorted: [" + a.join(", ") + "]";
    steps.push("Comparisons: " + comparisons + "; swaps: " + swaps + ".");
  } else if (op === "selection") {
    title = "Selection Sort";
    let comparisons = 0,
      swaps = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        comparisons++;
        if (a[j] < a[min]) min = j;
      }
      if (min !== i) {
        [a[i], a[min]] = [a[min], a[i]];
        swaps++;
      }
      steps.push("Select minimum for index " + i + ": [" + a.join(", ") + "]");
    }
    answer = "Sorted: [" + a.join(", ") + "]";
    steps.push("Comparisons: " + comparisons + "; swaps: " + swaps + ".");
  } else {
    const input = $("searchTarget").value.trim();
    if (!DECIMAL.test(input) || !Number.isFinite(Number(input)))
      throw Error("Enter a valid target number.");
    const target = Number(input);
    let found = -1;
    if (op === "linear") {
      title = "Linear Search";
      for (let i = 0; i < a.length; i++) {
        steps.push(
          "Check index " +
            i +
            ": " +
            a[i] +
            " " +
            (a[i] === target ? "=" : "≠") +
            " " +
            target,
        );
        if (a[i] === target) {
          found = i;
          break;
        }
      }
      answer =
        found === -1
          ? "Target not found"
          : "Found at index " + found + " (position " + (found + 1) + ")";
    } else {
      title = "Binary Search";
      const sorted = [...a].sort((x, y) => x - y);
      if (a.some((x, i) => x !== sorted[i]))
        steps.push("First, sort a copy: [" + sorted.join(", ") + "].");
      a.splice(0, a.length, ...sorted);
      let low = 0,
        high = a.length - 1;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        steps.push(
          "low=" +
            low +
            ", high=" +
            high +
            ", mid=" +
            mid +
            ", value=" +
            a[mid],
        );
        if (a[mid] === target) {
          found = mid;
          break;
        }
        if (a[mid] < target) {
          low = mid + 1;
          steps.push("Target is larger → search right half.");
        } else {
          high = mid - 1;
          steps.push("Target is smaller → search left half.");
        }
      }
      answer =
        found === -1
          ? "Target not found in sorted array"
          : "Found at sorted index " +
            found +
            " (position " +
            (found + 1) +
            ")";
    }
  }
  drawBars(a);
  result(
    "sortResult",
    "<h3>" +
      title +
      '</h3><div class="big-answer">' +
      html(answer) +
      '</div><h3 class="mt">Step-by-step process</h3>' +
      sequence(steps.length ? steps : ["The array has only one element."]),
    "success",
  );
}
document.querySelectorAll("[data-sort]").forEach((b) =>
  b.addEventListener("click", () => {
    try {
      runSort(b.dataset.sort);
    } catch (e) {
      fail("sortResult", e);
    }
  }),
);


// No automatic calculations or prefilled examples: users enter all values manually.

// Reset only the selected module's values, result and visualization.
const emptyMessage = {
  sets: "Choose an operation to see the result.",
  math: "Choose an algorithm to see the answer and step-by-step solution.",
  logic: "Generate a truth table or compare two logical expressions.",
  sorting:
    "Choose an operation to see the result and step-by-step explanation.",
};
const resultIds = {
  sets: "setResult",
  math: "mathResult",
  logic: "logicResult",
  sorting: "sortResult",
};
function resetModule(module) {
  const section = document.getElementById(module);
  section.querySelectorAll("input, textarea").forEach((el) => (el.value = ""));
  // Restore the first operation as the only highlighted button on Clear.
  const operationButtons = [
    ...section.querySelectorAll(".buttons .btn:not(.btn-reset)"),
  ];
  operationButtons.forEach((button, index) => {
    button.classList.toggle("primary", index === 0);
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", String(index === 0));
  });
  const area = document.getElementById(resultIds[module]);
  area.className = "result";
  area.innerHTML =
    '<div class="empty-result"><div class="empty-icon">' +
    document.querySelector("#" + module + " .section-icon").innerHTML +
    "</div><div><strong>Ready when you are</strong><p>" +
    html(emptyMessage[module]) +
    "</p></div></div>";
  if (module === "sorting")
    document.getElementById("sortBars").replaceChildren();
  const first = section.querySelector("input, textarea");
  if (first) first.focus();
}
document
  .querySelectorAll("[data-clear]")
  .forEach((b) =>
    b.addEventListener("click", () => resetModule(b.dataset.clear)),
  );
// Single-selection operation buttons: exactly one highlighted button per module.
// Applies to Sets, Math, Logic, and Sorting.
document.querySelectorAll(".view .buttons").forEach((group) => {
  const operationButtons = [...group.querySelectorAll(".btn:not(.btn-reset)")];
  if (!operationButtons.length) return;
  operationButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("primary")),
    );
    button.addEventListener("click", () => {
      operationButtons.forEach((other) => {
        const selected = other === button;
        other.classList.toggle("primary", selected);
        other.classList.remove("is-selected");
        other.setAttribute("aria-pressed", String(selected));
      });
    });
  });
});
// Enter runs the currently selected calculation button in that module.
// Textareas keep their normal behavior.
document.querySelectorAll(".view input").forEach((input) =>
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && !ev.isComposing) {
      const action = input
        .closest("section")
        .querySelector(".buttons .btn.primary");
      if (action) {
        ev.preventDefault();
        action.click();
      }
    }
  }),
);
// Keep active navigation marked for assistive technologies on initial load.
document.querySelector(".nav-btn.active").setAttribute("aria-current", "page");
