let currentInput = "";
function appendNumber(num) { currentInput += num; updateDisplay(); }
// Additional functions for operator, clear, and calculate
function updateDisplay() { document.getElementById('display').innerText = currentInput || "0"; }
