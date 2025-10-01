const task = document.getElementById("task");
const listContainer = document.getElementById("list-container");
const myBtn = document.getElementById("myBtn");

myBtn.addEventListener("click", function () {
  if (task.value === '') {
    alert("Please enter a task");
  } else {
    let li = document.createElement("li");
    li.textContent = task.value;
    let span = document.createElement("span");
    span.textContent = "\u00d7"; 
    li.appendChild(span);
    listContainer.appendChild(li);
  }
  task.value = '';
});
listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});
