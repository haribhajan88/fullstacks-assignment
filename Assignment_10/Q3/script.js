const url = "http://localhost:3003/tasks";

function loadTasks() {
  const filter = $("#filter").val();
  const params =
    filter === "completed"
      ? { completed: true }
      : filter
        ? { priority: filter }
        : {};

  $.ajax({
    url,
    data: params,
    success: function (tasks) {
      $("#tasks").empty();
      $("#message").text(tasks.length ? "" : "No tasks found.");

      tasks.forEach(function (task) {
        const row = $('<div class="card"></div>');
        const checkbox = $("<input type='checkbox'>").prop(
          "checked",
          task.completed
        );

        checkbox.on("change", function () {
          const box = $(this);
          const value = box.prop("checked");
          box.prop("disabled", true);

          $.ajax({
            url: url + "/" + task.id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: value }),
            success: loadTasks,
            error: function () {
              box.prop("checked", !value).prop("disabled", false);
              $("#message").text("Update failed.");
            }
          });
        });

        row.append(
          checkbox,
          $("<span>").text(" " + task.title + " — " + task.priority)
        );
        $("#tasks").append(row);
      });
    },
    error: function () {
      $("#message").text("Could not load tasks.");
    }
  });
}

$("#filter").on("change", loadTasks);
loadTasks();
