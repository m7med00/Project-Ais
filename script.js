// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Select the signup form if it exists
  const form = document.querySelector(".form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // prevent page reload

      // Get input values
      const name = form.querySelector("input[name='name']").value.trim();
      const email = form.querySelector("input[name='email']").value.trim();
      const password = form.querySelector("input[name='password']").value.trim();

      // Simple validation
      if (name === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
      }

      // Email format check
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Password length check
      if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
      }

      // If everything is valid
      alert("Sign up successful! 🎉");
      form.reset(); // clear form
    });
  }
});
