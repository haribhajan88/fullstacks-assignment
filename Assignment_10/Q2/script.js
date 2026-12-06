const url = "http://localhost:3002/employees";
const employeesContainer = document.querySelector("#employees");
const message = document.querySelector("#message");

function loadEmployees() {
  const request = new XMLHttpRequest();
  request.open("GET", url);

  request.onload = function () {
    if (request.status < 200 || request.status >= 300) {
      message.textContent = "Could not load employees.";
      return;
    }

    employeesContainer.replaceChildren();
    const employees = JSON.parse(request.responseText);

    employees.forEach(function (employee) {
      const row = document.createElement("div");
      row.className = "card";

      const name = document.createElement("strong");
      name.textContent = employee.name;

      const button = document.createElement("button");
      button.textContent = employee.status;
      button.addEventListener("click", function () {
        updateStatus(employee, button);
      });

      row.append(name, button);
      employeesContainer.append(row);
    });
  };

  request.onerror = function () {
    message.textContent = "Could not load employees.";
  };

  request.send();
}

function updateStatus(employee, button) {
  const previous = button.textContent;
  const next = previous === "active" ? "inactive" : "active";
  button.textContent = next;
  button.disabled = true;

  const request = new XMLHttpRequest();
  request.open("PATCH", url + "/" + employee.id);
  request.setRequestHeader("Content-Type", "application/json");

  request.onload = function () {
    button.disabled = false;
    if (request.status < 200 || request.status >= 300) {
      button.textContent = previous;
      message.textContent = "Update failed. Please try again.";
    }
  };

  request.onerror = function () {
    button.disabled = false;
    button.textContent = previous;
    message.textContent = "Update failed. Please try again.";
  };

  request.send(JSON.stringify({ status: next }));
}

loadEmployees();
