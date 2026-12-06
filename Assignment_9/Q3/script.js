$(function () {
  const faqs = [
    ["What is jQuery?", "A JavaScript library."],
    ["What is AJAX?", "A way to request data without reloading."],
    ["What is HTML?", "It structures web pages."],
    ["What is CSS?", "It styles web pages."],
    ["What is JavaScript?", "It adds interactivity."]
  ];

  faqs.forEach(([questionText, answerText]) => {
    const item = $('<article class="faq-item">');
    const question = $('<button class="question">').text(questionText);
    const answer = $('<div class="answer">')
      .append(
        $("<p>").text(answerText),
        $("<label>")
          .text("Your note: ")
          .append('<input placeholder="Optional note">')
      )
      .hide();

    item.append(question, answer);
    $("#faq").append(item);
  });

  $(".question")
    .on("click", function () {
      $(this).next(".answer").stop(true, true).toggle();
    })
    .on("dblclick", function () {
      $(".answer").hide();
    })
    .hover(
      function () {
        $(this).css("color", "#d14a25");
      },
      function () {
        $(this).css("color", "");
      }
    );

  $(".answer input")
    .on("focus", function () {
      $(this).closest(".faq-item").find(".question").css("background", "#ffe8a3");
    })
    .on("blur", function () {
      $(this).closest(".faq-item").find(".question").css("background", "");
    });
});
