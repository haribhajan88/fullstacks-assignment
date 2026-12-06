$(function () {
  const titles = [
    "Student discount",
    "Free delivery",
    "Weekend deal",
    "New arrivals",
    "Festival offer"
  ];

  titles.forEach((title, index) => {
    $("#bannerSelect").append($("<option>").val(index).text(title));
    $("#banners").append(
      $("<article>", { class: "banner", text: title }).toggle(index === 0)
    );
  });

  const selectedBanner = () => {
    return $(".banner").eq(Number($("#bannerSelect").val()));
  };

  $("#hide").on("click", () => selectedBanner().stop(true, true).hide());
  $("#show").on("click", () => selectedBanner().stop(true, true).show());
  $("#up").on("click", () => selectedBanner().stop(true, true).slideUp());
  $("#down").on("click", () => selectedBanner().stop(true, true).slideDown());
  $("#out").on("click", () => selectedBanner().stop(true, true).fadeOut());
  $("#in").on("click", () => selectedBanner().stop(true, true).fadeIn());

  let current = 0;
  let playing = true;

  setInterval(function () {
    if (!playing) {
      return;
    }

    $(".banner").stop(true, true).fadeOut(300);
    current = (current + 1) % $(".banner").length;
    $(".banner").eq(current).stop(true, true).fadeIn(300);
    $("#bannerSelect").val(current);
  }, 5000);

  $("#rotate").on("click", function () {
    playing = !playing;
    $(this).text(playing ? "Pause rotation" : "Resume rotation");
  });
});
