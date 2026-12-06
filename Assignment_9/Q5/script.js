$(function () {
  const groups = [
    {
      dept: "Engineering",
      manager: "Aman",
      members: ["Priya", "Rahul", "Neha"]
    },
    {
      dept: "Marketing",
      manager: "Riya",
      members: ["Arjun", "Simran"]
    }
  ];

  groups.forEach((group) => {
    const section = $('<section class="department">');
    const head = $('<button class="dept-name">').text(group.dept);
    const team = $('<div class="team">');
    const manager = $('<button class="manager">').text(`Manager: ${group.manager}`);
    const list = $('<div class="members">');

    group.members.forEach((name) => {
      const row = $('<div class="employee-row">');
      const employee = $('<span class="employee" tabindex="0">').text(name);
      const contact = $('<span class="contact">')
        .text(` | ${name.toLowerCase()}@example.com`)
        .hide();

      row.append(employee, contact);
      list.append(row);
    });

    team.append(manager, $('<button class="collapse">').text("Collapse / Expand"), list);
    section.append(head, team);
    $("#teams").append(section);
  });

  $(".dept-name").on("click", function () {
    $(this).parent().children(".team").find(".employee-row").toggleClass("department-color");
  });

  $(".manager").on("click", function () {
    $(this).parent().find(".employee-row").toggleClass("highlight");
  });

  $(".employee")
    .hover(
      function () {
        $(this).next(".contact").show();
      },
      function () {
        $(this).next(".contact").hide();
      }
    )
    .on("focus", function () {
      $(this).next(".contact").show();
    })
    .on("blur", function () {
      $(this).next(".contact").hide();
    });

  $("#random").on("click", function () {
    const rows = $(".employee-row");
    rows.removeClass("highlight").css("outline", "");

    const chosen = rows.eq(Math.floor(Math.random() * rows.length));
    chosen.siblings(".employee-row").addClass("highlight");
    chosen.css("outline", "2px solid #3569cc");
  });

  $(".collapse").on("click", function () {
    $(this).parent().find(".members").toggle();
  });
});
