const app = document.getElementById("app");

let todoList = [];
let editIndex = null;

/* ================= START ================= */
window.onload = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    showLogin();
  } else {
    showSignup();
  }
};

/* ================= SIGNUP ================= */
function showSignup() {
  app.innerHTML = `
    <div class="container">
      <h2>Sign Up</h2>

      <input id="name" placeholder="Name">
      <input id="email" placeholder="Email">
      <input id="password" type="password" placeholder="Password">

      <button onclick="register()">Register</button>

      <p>Already have account? <span class="switch" onclick="showLogin()">Login</span></p>
    </div>
  `;
}

function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));

  alert("Account created!");
  showLogin();
}

/* ================= LOGIN ================= */
function showLogin() {
  app.innerHTML = `
    <div class="container">
      <h2>Login</h2>

      <input id="email" placeholder="Email">
      <input id="password" type="password" placeholder="Password">

      <button onclick="login()">Login</button>

      <p>No account? <span class="switch" onclick="showSignup()">Sign Up</span></p>
    </div>
  `;
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No account found");
    return;
  }

  if (email === user.email && password === user.password) {
    showTodoApp(user.name);
  } else {
    alert("Wrong email or password");
  }
}

/* ================= TODO APP ================= */
function showTodoApp(username) {
  const saved = JSON.parse(localStorage.getItem("todos"));
  todoList = Array.isArray(saved) ? saved : [];

  app.innerHTML = `
    <div class="container">
      <h2>Todo App</h2>
      <p>Welcome, ${username}</p>

      <button onclick="logout()">Logout</button>

      <textarea id="taskInput" placeholder="Enter task..."></textarea>

      <button onclick="addTodo()">Add / Update</button>

      <div class="todoContainer"></div>
    </div>
  `;

  updateUI();
}

/* ================= TODO FUNCTIONS ================= */
function addTodo() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (!value) return;

  if (editIndex !== null) {
    todoList[editIndex].text = value;
    editIndex = null;
  } else {
    todoList.push({ text: value, completed: false });
  }

  input.value = "";
  saveTodos();
  updateUI();
}

function editTodo(index) {
  const input = document.getElementById("taskInput");

  input.value = todoList[index].text;
  editIndex = index;
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  saveTodos();
  updateUI();
}

function toggleTodo(index) {
  todoList[index].completed = !todoList[index].completed;
  saveTodos();
  updateUI();
}

/* ================= UI ================= */
function updateUI() {
  const container = document.querySelector(".todoContainer");
  if (!container) return;

  let html = "";

  todoList.forEach((t, i) => {
    html += `
      <div class="todo ${t.completed ? "completed" : ""}">
        <p onclick="toggleTodo(${i})">${t.text}</p>

        <div class="btnContainer">

          <i class="fa-solid fa-pen-to-square" onclick="editTodo(${i})" title="Edit"></i>

          <i class="fa-solid fa-xmark" onclick="deleteTodo(${i})" title="Delete"></i>

          <i class="fa-solid fa-check" onclick="toggleTodo(${i})" title="Complete"></i>

        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/* ================= STORAGE ================= */
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todoList));
}

/* ================= LOGOUT ================= */
function logout() {
  location.reload();
}
