$(function () {
  const courses = [
    "Java Programming",
    "Cybersecurity Basics",
    "Machine Learning",
    "Full Stack Development",
    "Computer Networks",
    "Data Structures"
  ];

  courses.forEach((course) => {
    $("#courses").append(
      $("<li>").text(course).attr("data-name", course)
    );
  });

  function filterCourses() {
    const query = $("#search").val().trim().toLowerCase();
    let count = 0;

    $("#courses li").each(function () {
      const name = $(this).attr("data-name");
      const index = name.toLowerCase().indexOf(query);
      const matches = index !== -1;

      $(this).toggle(matches).empty();

      if (matches) {
        count++;

        if (query) {
          $(this).append(
            document.createTextNode(name.slice(0, index)),
            $("<span>")
              .text(name.slice(index, index + query.length))
              .css({
                "background-color": "#ffe66d",
                "font-weight": "bold"
              }),
            document.createTextNode(name.slice(index + query.length))
          );
        } else {
          $(this).text(name);
        }
      }
    });

    $("#count").text(`${count} course(s) found`);
  }

  $("#search").on("keyup", filterCourses);
  $("#clear").on("click", function () {
    $("#search").val("");
    filterCourses();
  });

  filterCourses();
});
