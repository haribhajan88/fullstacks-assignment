$(function () {
  function showMessage(text) {
    $("#message").empty().append($("<span>").text(text));
  }

  function addTopic(name) {
    const row = $("<article>", { class: "topic" }).append(
      $("<strong>").text(`${name} `),
      $('<span class="status">').text("Notifications disabled "),
      $('<button class="subscribe">').text("Subscribe"),
      $('<button class="unsubscribe">').text("Unsubscribe"),
      $('<button class="remove">').text("Remove")
    );

    $("#topics").append(row);

    row.find(".subscribe").on("click", function () {
      row.find(".status").text("Notifications enabled ");
      showMessage(`Subscribed to ${name}.`);
    });

    row.find(".unsubscribe").on("click", function () {
      row.find(".status").text("Notifications disabled ");
      showMessage(`Unsubscribed from ${name}.`);
    });

    row.find(".remove").on("click", function () {
      row.find("button").off("click");
      row.remove();
      showMessage(`Removed ${name}.`);
    });
  }

  ["Cybersecurity", "Java", "Machine Learning", "Web Development", "Networking"]
    .forEach(addTopic);

  $("#addForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#topic").val().trim();
    if (!name) {
      return;
    }

    addTopic(name);
    $("#topic").val("");
    showMessage(`Added ${name}.`);
  });
});
