// Personal site — minimal JS. No framework, no dependencies.

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// A hello for the curious. Recruiters who read source code are the good kind.
console.log(
  "%c👋 You opened devtools on a hand-written page.\nNo framework. No build step. One stylesheet.\nSource: https://github.com/vl4dt/vl4dt.github.io",
  "color:#2563eb; font-weight:600;"
);