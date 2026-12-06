let latestRequest = 0;

async function loadTimetable() {
  const requestId = ++latestRequest;
  const message = document.querySelector("#message");
  const classesContainer = document.querySelector("#classes");
  const day = document.querySelector("#day").value;

  message.textContent = "Loading...";

  try {
    const response = await fetch(
      "http://localhost:3005/timetable?day=" + encodeURIComponent(day)
    );
    if (!response.ok) {
      throw new Error("Failed");
    }

    const classes = await response.json();
    if (requestId !== latestRequest) {
      return;
    }

    classesContainer.replaceChildren();
    message.textContent = classes.length ? "" : "No classes today.";

    classes.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "card";
      row.textContent =
        item.subject + " | " + item.faculty + " | " + item.time;
      classesContainer.append(row);
    });
  } catch (_error) {
    if (requestId === latestRequest) {
      message.textContent = "Could not load timetable.";
    }
  }
}

document.querySelector("#day").addEventListener("change", loadTimetable);
loadTimetable();
