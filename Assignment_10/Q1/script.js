let request;

function search() {
  if (request) {
    request.abort();
  }

  $("#message").text("Loading...");
  request = $.ajax({
    url: "http://localhost:3001/products",
    data: { q: $("#search").val() },
    success: function (data) {
      $("#results").empty();
      $("#message").text(data.length ? "" : "No products found");

      data.forEach(function (product) {
        const card = $('<div class="card"></div>');
        $("<img>")
          .attr({
            src: product.image,
            alt: product.name,
            width: 120
          })
          .appendTo(card);
        $("<strong>")
          .text(product.name + " - ₹" + product.price)
          .appendTo(card);
        $("#results").append(card);
      });
    },
    error: function (_xhr, status) {
      if (status !== "abort") {
        $("#message").text("Could not load products.");
      }
    }
  });
}

$("#search").on("input", search);
search();
