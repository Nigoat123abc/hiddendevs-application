// Import Node.js HTTP module
const http = require("http");

// Helper function to send HTML content
function send(res, status, content) {
  res.writeHead(status, { "Content-Type": "text/html" }); // Set HTTP headers
  res.end(content); // Send response
}

// Create HTTP server
const server = http.createServer((req, res) => {
  // Only respond to the root page
  if (req.url === "/" && req.method === "GET") {

    // HTML content: To-Do List
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>To-Do List</title>

<!-- CSS Styles -->
<style>
  body {
    font-family:sans-serif; background:linear-gradient(135deg,#ff9a9e,#fad0c4);
    display:flex; justify-content:center; align-items:flex-start; min-height:100vh; margin:0; padding-top:50px;
  }

  .todo-container {
    background:white; padding:30px; border-radius:15px; width:300px;
    box-shadow:0 5px 15px rgba(0,0,0,0.3);
  }

  h1 { text-align:center; }

  input {
    width:100%; padding:10px; font-size:1rem; border-radius:10px; border:1px solid #ccc;
  }

  button.add-btn {
    margin-top:10px; width:100%; padding:10px; border:none;
    border-radius:10px; background:#ff7f50; color:white; font-size:1rem; cursor:pointer; transition:0.3s;
  }
  button.add-btn:hover { background:#ff4500; }

  ul { list-style:none; padding:0; margin-top:20px; }

  li {
    background:#f0f0f0; padding:10px; margin-bottom:10px; border-radius:10px;
    display:flex; justify-content:space-between; align-items:center;
    transition:0.3s;
  }
  li.completed { text-decoration: line-through; opacity:0.6; }

  button.delete-btn {
    background:#ff4d4d; border:none; border-radius:5px; color:white; cursor:pointer; padding:5px 10px;
    transition:0.3s;
  }
  button.delete-btn:hover { background:#ff0000; }
</style>
</head>
<body>

<div class="todo-container">
  <h1>My To-Do List</h1>
  <!-- Input to add tasks -->
  <input type="text" id="taskInput" placeholder="Enter a new task" />
  <button class="add-btn" onclick="addTask()">Add Task</button>

  <!-- Task list -->
  <ul id="taskList"></ul>
</div>

<!-- JavaScript for interactivity -->
<script>
  // Select the input and task list elements
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');

  // Function to add a new task
  function addTask() {
    const taskText = taskInput.value.trim(); // Remove whitespace
    if (!taskText) return; // Ignore empty input

    // Create list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";

    // Delete task on click
    delBtn.addEventListener('click', () => {
      taskList.removeChild(li);
    });

    // Toggle completed on click
    li.addEventListener('click', (e) => {
      // Avoid triggering when clicking delete button
      if (e.target !== delBtn) {
        li.classList.toggle('completed');
      }
    });

    // Add delete button to task
    li.appendChild(delBtn);

    // Add task to the list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
  }
</script>
</body>
</html>
    `;
    // Send HTML content
    return send(res, 200, html);
  }

  // 404 page for other URLs
  send(res, 404, "<h1>404 - Page Not Found</h1>");
});

// Start server on port 3000
server.listen(3000, () => {
  console.log("To-Do List website running at http://localhost:3000");
});
