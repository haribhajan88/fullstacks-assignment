// Save jQuery 3 under jq2 and keep jQuery 1.12.4 available as jq1.
var jq2 = jQuery.noConflict(true);

jq1(function () {
  let index = 0;
  const slides = jq1("#slides p");

  slides.hide().first().show();

  function showNextSlide() {
    slides.eq(index).hide();
    index = (index + 1) % slides.length;
    slides.eq(index).show();
  }

  jq1("#next").on("click", showNextSlide);
  setInterval(showNextSlide, 4000);

  jq1(".widget").on("click", function () {
    jq1(".widget").removeClass("highlight");
    jq1(this).addClass("highlight");
  });
});

jq2(function () {
  jq2("#open").on("click", function () {
    jq2("#modal").prop("hidden", false);
    jq2("#close").trigger("focus");
  });

  jq2("#close").on("click", function () {
    jq2("#modal").prop("hidden", true);
    jq2("#open").trigger("focus");
  });

  jq2("[data-tip]")
    .on("mouseenter focus", function () {
      jq2("#tip")
        .text(jq2(this).attr("data-tip"))
        .prop("hidden", false);
    })
    .on("mouseleave blur", function () {
      jq2("#tip").prop("hidden", true);
    });
});
