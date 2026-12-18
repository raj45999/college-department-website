function filterItems(cls, attr, val) {
  const items = document.getElementsByClassName(cls);
  for (let i = 0; i < items.length; i++) {
    const matches = val === "All" || items[i].getAttribute(attr) === val;
    items[i].style.display = matches ? "block" : "none";
  }
}

// Validate contact form before submission
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const role = document.getElementById("role").value;
  const text = document.getElementById("message").value.trim();
  const msg = document.getElementById("msg");

  msg.style.color = "#9e2a2b";

  if (!name || !email || !role || !text) {
    msg.textContent = "Please fill all required fields (*).";
    return false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Enter a valid email address.";
    return false;
  }

  if (phone && !/^[0-9]{10}$/.test(phone)) {
    msg.textContent = "Phone must be exactly 10 digits.";
    return false;
  }

  if (text.length < 15) {
    msg.textContent = "Message must be at least 15 characters.";
    return false;
  }

  msg.style.color = "#1e6030";
  msg.textContent = `Thank you, ${name}! Your message has been submitted.`;
  document.getElementById("contactForm").reset();
  return false;
}