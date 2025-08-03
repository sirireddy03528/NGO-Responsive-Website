document.getElementById('volunteerForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const interest = document.getElementById('interest').value;

  const message = document.getElementById('formMessage');

  if (name && email && phone && interest) {
    message.textContent = "Thank you for signing up! We'll contact you soon.";
    message.style.color = "green";
    this.reset();
  } else {
    message.textContent = "Please fill in all fields.";
    message.style.color = "red";
  }
});