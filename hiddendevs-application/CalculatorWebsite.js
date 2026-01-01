// Import Node.js HTTP module
const http = require("http");

// Helper function to send HTML responses
function send(res, status, content) {
  res.writeHead(status, { "Content-Type": "text/html" }); // Set status and content type
  res.end(content); // Send content to browser
}

// Create HTTP server
const server = http.createServer((req, res) => {
  // Only respond to home page GET requests
  if (req.url === "/" && req.method === "GET") {

    // HTML content: single-page calculator
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Calculator</title>

<!-- CSS styles -->
<style>
  /* Center page content */
  body {
    display:flex; justify-content:center; align-items:center;
    height:100vh; margin:0; font-family:sans-serif;
    background: linear-gradient(135deg,#89f7fe,#66a6ff);
  }

  /* Calculator card */
  .calculator {
    background:white; padding:30px; border-radius:15px;
    box-shadow:0 5px 15px rgba(0,0,0,0.3); text-align:center;
  }

  /* Display input styling */
  input {
    width:100%; font-size:2rem; text-align:right; padding:10px;
    margin-bottom:10px; border-radius:10px; border:1px solid #ccc;
  }

  /* Button styling */
  button {
    width:60px; height:60px; margin:5px; font-size:1.5rem;
    border:none; border-radius:10px; background:#ff7f50; color:white;
    cursor:pointer; transition:0.3s;
  }
  button:hover { background:#ff4500; } /* Hover effect */
</style>
</head>
<body>

<!-- Calculator card -->
<div class="calculator">
  <!-- Display -->
  <input type="text" id="display" disabled placeholder="0"/>
  <br/>

  <!-- Calculator buttons -->
  <button onclick="press('7')">7</button>
  <button onclick="press('8')">8</button>
  <button onclick="press('9')">9</button>
  <button onclick="press('/')">/</button>
  <br/>
  <button onclick="press('4')">4</button>
  <button onclick="press('5')">5</button>
  <button onclick="press('6')">6</button>
  <button onclick="press('*')">*</button>
  <br/>
  <button onclick="press('1')">1</button>
  <button onclick="press('2')">2</button>
  <button onclick="press('3')">3</button>
  <button onclick="press('-')">-</button>
  <br/>
  <button onclick="press('0')">0</button>
  <button onclick="press('.')">.</button>
  <button onclick="calculate()">=</button>
  <button onclick="press('+')">+</button>
  <br/>
  <button onclick="clearDisplay()" style="width:260px; background:#32cd32;">Clear</button>
</div>

<!-- JavaScript logic -->
<script>
  let expression = ""; // Store current input

  // Function to append numbers/operators
  function press(num) {
    expression += num; // Add character
    document.getElementById('display').value = expression; // Update display
  }

  // Function to calculate result
  function calculate() {
    try {
      // Evaluate expression
      expression = eval(expression).toString();
      document.getElementById('display').value = expression;
    } catch {
      // Handle invalid input
      document.getElementById('display').value = "Error";
      expression = "";
    }
  }

  // Function to clear display
  function clearDisplay() {
    expression = "";
    document.getElementById('display').value = "";
  }
</script>
</body>
</html>
    `;
    // Send HTML to browser
    return send(res, 200, html);
  }

  // 404 page for other paths
  send(res, 404, "<h1>404 - Page Not Found</h1>");
});

// Start server on port 3000
server.listen(3000, () => {
  console.log("Calculator website running at http://localhost:3000");
});
