$(function () {
  const hour = new Date().getHours();
  const timePart = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";

  $("#greeting").text(`Good ${timePart}, welcome!`);

  $("#change").on("click", function () {
    $("#greeting").text("Believe in yourself and keep going!");
  });

  $("#toggle").on("click", function () {
    $("#welcome").toggle();
  });

  $("#greeting").on("click", function () {
    alert($(this).text());
  });
});
