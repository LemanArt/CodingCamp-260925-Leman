// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  // Validation rules
  if (name === "" || email === "" || phone === "" || message === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "All fields are required!";
    return;
  }

  // Simple email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  // Phone number validation (only digits)
  let phonePattern = /^[0-9]{8,15}$/;
  if (!phone.match(phonePattern)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid phone number (8–15 digits).";
    return;
  }

  // Success
  formMessage.style.color = "green";
  formMessage.textContent = "Message sent successfully! ✅";
  
  // Reset form
  document.getElementById("contactForm").reset();
});
