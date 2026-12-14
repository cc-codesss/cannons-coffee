const loginForm = document.getElementById("login-form");
const messageDiv = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  // Grab the values from the form
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Show the form data in the console
  console.log("Login form data:", { name, email, password });

  // Welcome message using a template literal
  messageDiv.innerHTML = `<h2>Welcome, ${name}! You are logged in!</h2>`;

  // BONUS: hide the form once the message shows
  loginForm.style.display = "none";
});
