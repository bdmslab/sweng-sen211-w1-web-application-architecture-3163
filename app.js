const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const error = document.querySelector("#error");
const filter = document.querySelector("#filter");
const list = document.querySelector("#task-list");

// Show only the tasks that match the selected status
const applyFilter = () => {
  const selected = filter.value;
  list.querySelectorAll("li").forEach((item) => {
    const status = item.classList.contains("completed") ? "completed" : "pending";
    item.hidden = selected !== "all" && selected !== status;
  });
};

const createButton = (label, onClick) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
};

const addTask = (title) => {
  const item = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = title; // textContent prevents HTML injection

  const toggle = createButton("Complete", () => {
    const done = item.classList.toggle("completed");
    toggle.textContent = done ? "Undo" : "Complete";
    applyFilter();
  });
  const remove = createButton("Delete", () => item.remove());

  item.append(text, toggle, remove);
  list.append(item);
  applyFilter();
};

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const title = input.value.trim();

  if (!title) {
    error.textContent = "Please enter a task title.";
    input.focus();
    return;
  }

  error.textContent = "";
  addTask(title);
  input.value = "";
  input.focus();
});

input.addEventListener("input", () => { error.textContent = ""; });
filter.addEventListener("change", applyFilter);
