const inquiryForm = document.getElementById("inquiry-form");
const messageDiv = document.getElementById("message");

inquiryForm.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  // Grab the values from the form
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const comments = document.getElementById("comments").value;
  const flavor = document.getElementById("flavor").value;
  const interest = document.querySelector('input[name="interest"]:checked').value;

  // Show the form data in the console
  console.log("Inquiry form data:", {
    name,
    email,
    phone,
    comments,
    flavor,
    interest,
  });

  // Thank you message using a template literal
  messageDiv.innerHTML = `
    <h2>Thank you ${name}!</h2>
    <p>We appreciate your interest in ${interest}. Your favorite coffee flavor is ${flavor} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.</p>
  `;

  // BONUS: hide the form once the message shows
  inquiryForm.style.display = "none";
});
