const url = "http://localhost:3006/users";

document.querySelector("#form").addEventListener("submit", async function (event) {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector("button");
  const name = document.querySelector("#name").value.trim();
  const email = document
    .querySelector("#email")
    .value.trim()
    .toLowerCase();
  const message = document.querySelector("#message");

  if (!name) {
    message.textContent = "Please enter your name.";
    return;
  }

  button.disabled = true;
  message.textContent = "Checking...";

  try {
    const result = await axios.get(url, { params: { email } });
    if (result.data.length) {
      message.textContent = "Email already registered.";
      return;
    }

    await axios.post(url, { name, email });
    message.textContent = "Registration successful!";
    form.reset();
  } catch (_error) {
    message.textContent = "Could not register. Please try again.";
  } finally {
    button.disabled = false;
  }
});
