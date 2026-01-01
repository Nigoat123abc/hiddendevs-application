// Import Node.js built-in HTTP module to create a web server
const http = require("http");

// Helper function to send HTML responses
function send(res, status, content) {
  // Set status code and content type
  res.writeHead(status, { "Content-Type": "text/html" });
  // Send the content
  res.end(content);
}

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Check if request is for the home page
  if (req.url === "/" && req.method === "GET") {

    // HTML content: all in one file
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Amazing Website</title>

<!-- CSS styles -->
<style>
  /* Page background and font */
  body {
    margin:0; font-family:sans-serif;
    background:linear-gradient(135deg,#70e1f5,#ffd194);
    color:#333;
  }

  /* Header styling */
  header { text-align:center; padding:50px; }
  header h1 { font-size:3rem; margin:0; }
  header p { font-size:1.2rem; margin-top:10px; }

  /* Section layout for feature cards */
  section { display:flex; justify-content:center; flex-wrap:wrap; margin:20px; }

  /* Card styling */
  .card {
    background:white; border-radius:15px; padding:20px; margin:10px; width:200px;
    box-shadow:0 4px 10px rgba(0,0,0,0.2); transition: transform 0.3s;
  }
  .card:hover { transform: translateY(-10px); } /* Hover effect */

  /* Button styling */
  button {
    padding:10px 20px; border:none; border-radius:10px;
    background:#ff7f50; color:white; cursor:pointer; transition: 0.3s;
  }
  button:hover { background:#ff4500; } /* Button hover */

  /* Footer styling */
  footer { text-align:center; padding:20px; margin-top:40px; font-size:0.9rem; }
</style>
</head>
<body>
<!-- Header -->
<header>
  <h1>Welcome to My Amazing Website</h1>
  <p>Interactive, modern, and fully JavaScript-powered</p>
</header>

<!-- Features Section -->
<section>
  <div class="card">
    <h3>Feature 1</h3>
    <p>Impressive hover effect with modern card design.</p>
  </div>
  <div class="card">
    <h3>Feature 2</h3>
    <p>Clean layout with gradient background.</p>
  </div>
  <div class="card">
    <h3>Feature 3</h3>
    <p>Interactive button below demonstrates JS in action.</p>
    <!-- Interactive button -->
    <button id="magicBtn">Click me!</button>
  </div>
</section>

<!-- Footer -->
<footer>
  Made with ❤️ by me
</footer>

<!-- JavaScript for interactivity -->
<script>
  // Select the button element
  const btn = document.getElementById('magicBtn');

  // Add click event listener
  btn.addEventListener('click', () => {
    btn.innerText = "You clicked me!"; // Change button text
    btn.style.background = "#32cd32";   // Change button color
  });
</script>
</body>
</html>
    `;
    // Send the HTML to the client
    return send(res, 200, html);
  }

  // 404 page for any other paths
  send(res, 404, "<h1>404 - Page Not Found</h1>");
});

// Start the server on port 3000
server.listen(3000, () => {
  console.log("Amazing Website running at http://localhost:3000");
});
