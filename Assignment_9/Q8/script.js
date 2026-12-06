$(function () {
  function createPost(title) {
    return $("<article>", { class: "post" }).append(
      $("<h3>").text(title),
      $('<button class="tag">').text("Add tags")
    );
  }

  const initialPosts = [
    "Getting started with Java",
    "Cybersecurity tips",
    "Learning jQuery",
    "Machine Learning basics",
    "Full Stack projects"
  ];

  initialPosts.forEach((title) => {
    $("#posts").append(createPost(title));
  });

  function getPostTitle() {
    return $("#title").val().trim() || "New blog post";
  }

  function highlightPosts() {
    const keyword = $("#keyword").val().trim().toLowerCase();

    $(".post").each(function () {
      const matches = Boolean(
        keyword &&
        $(this).find("h3").text().toLowerCase().includes(keyword)
      );
      $(this).toggleClass("highlight", matches);
    });
  }

  $("#add").on("click", function () {
    $("#posts").append(createPost(getPostTitle()));
    highlightPosts();
  });

  $("#featured").on("click", function () {
    $("#posts").prepend(createPost(`Featured: ${getPostTitle()}`));
    highlightPosts();
  });

  $("#remove").on("click", function () {
    $("#posts .post").last().remove();
  });

  $("#posts").on("click", ".tag", function () {
    if (!$(this).siblings(".before-tag").length) {
      $(this)
        .before('<span class="before-tag">#Blog </span>')
        .after('<span class="after-tag"> #Featured</span>');
    }
  });

  $("#keyword").on("input", highlightPosts);
});
