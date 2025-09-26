document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("new-todo");
  const todoList = document.getElementById("todo-list");
  const itemsLeft = document.getElementById("items-left");
  const filters = document.querySelectorAll(".filter");
  const clearCompletedBtn = document.getElementById("clear-completed");

  let todos = [];

  function renderTodos(filter = "all") {
    todoList.innerHTML = "";
    let filteredTodos = todos;

    if (filter === "active") {
      filteredTodos = todos.filter(t => !t.completed);
    } else if (filter === "completed") {
      filteredTodos = todos.filter(t => t.completed);
    }

    filteredTodos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.classList.toggle("completed", todo.completed);

      li.innerHTML = `
        <input type="checkbox" ${todo.completed ? "checked" : ""} data-index="${index}">
        <span class="text">${todo.text}</span>
      `;

      todoList.appendChild(li);
    });

    itemsLeft.textContent = `${todos.filter(t => !t.completed).length} items left`;
  }

  todoInput.addEventListener("keypress", e => {
    if (e.key === "Enter" && todoInput.value.trim() !== "") {
      todos.push({ text: todoInput.value.trim(), completed: false });
      todoInput.value = "";
      renderTodos();
    }
  });

  todoList.addEventListener("change", e => {
    if (e.target.type === "checkbox") {
      const index = e.target.dataset.index;
      todos[index].completed = e.target.checked;
      renderTodos();
    }
  });

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter.active").classList.remove("active");
      btn.classList.add("active");
      renderTodos(btn.dataset.filter);
    });
  });

  clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
  });

  renderTodos();
});
