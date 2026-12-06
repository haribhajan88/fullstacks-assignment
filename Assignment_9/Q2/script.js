$(function () {
  const products = [
    ["Laptop", "Portable computer", 10, true],
    ["Mouse", "Wireless mouse", 0, true],
    ["Keyboard", "Mechanical keys", 15, true],
    ["Monitor", "Full HD screen", 5, false],
    ["Headphones", "Noise isolation", 0, true]
  ];

  products.forEach(([name, detail, discount, stock]) => {
    const product = $("<article>", {
      class: "product",
      tabindex: "0",
      "data-discount": discount,
      "data-stock": stock
    });

    const details = $("<p>", {
      class: "details",
      text: `${detail} | Discount: ${discount}% | ${stock ? "In stock" : "Out of stock"}`
    }).hide();

    product.append(
      $("<strong>").text(name),
      $("<button>", {
        class: "fav",
        "aria-label": "Toggle favourite",
        text: "♡"
      }),
      details
    );

    $("#products").append(product);
  });

  $(".product[data-discount!='0']").css("border-left", "6px solid orange");

  $(".product")
    .on("click", function () {
      $(".product").removeClass("highlight");
      $(this).addClass("highlight");

      if ($(this).attr("data-stock") === "false") {
        alert("This product is out of stock.");
      }
    })
    .hover(
      function () {
        $(this).find(".details").stop(true, true).show();
      },
      function () {
        $(this).find(".details").hide();
      }
    );

  $(".fav").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).text($(this).hasClass("selected") ? "♥" : "♡");
  });
});
