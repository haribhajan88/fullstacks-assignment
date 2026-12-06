const endpoints = ["users", "orders", "products"];

Promise.all(
  endpoints.map(function (name) {
    return fetch("http://localhost:3004/" + name)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Failed");
        }
        return response.json();
      })
      .then(function (data) {
        return { name, count: data.length };
      })
      .catch(function () {
        return { name, count: null };
      });
  })
).then(function (results) {
  let failed = false;

  results.forEach(function (result) {
    document.getElementById(result.name).textContent =
      result.count === null ? "Unavailable" : result.count;

    if (result.count === null) {
      failed = true;
    }
  });

  if (failed) {
    document.getElementById("message").textContent =
      "Some data could not be loaded.";
  }
});
