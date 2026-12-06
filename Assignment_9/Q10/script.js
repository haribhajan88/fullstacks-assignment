$(function () {
  const registeredEmails = [
    "aman@example.com",
    "priya@example.com",
    "rahul@example.com",
    "neha@example.com",
    "arjun@example.com"
  ];

  function checkField(id, error) {
    $(`#${id}`).css(
      "border",
      error ? "2px solid red" : "1px solid #9ca3af"
    );
    $(`#${id}Error`).text(error);
    return !error;
  }

  $("#register").on("submit", function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim().toLowerCase();
    const password = $("#password").val();

    const validName = checkField("name", name ? "" : "Name is required.");
    const validEmail = checkField(
      "email",
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Enter a valid email."
        : registeredEmails.includes(email)
          ? "Email already registered."
          : ""
    );
    const validPassword = checkField(
      "password",
      password.length >= 8
        ? ""
        : "Password must be at least 8 characters."
    );

    if (validName && validEmail && validPassword) {
      registeredEmails.push(email);
      $("#message").text("Registration successful!");
      this.reset();
    } else {
      $("#message").text("Please correct the highlighted fields.");
    }
  });
});
