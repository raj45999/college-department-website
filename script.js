// Filter notices or programmes by attribute
function filterItems(cls, attr, val) {
  var items = document.getElementsByClassName(cls);
  for (var i = 0; i < items.length; i++) items[i].style.display = (val === "All" || items[i].getAttribute(attr) === val) ? "block" : "none";
}
// Validate contact form before submission
function validateForm() {
  var name = document.getElementById("name").value.trim(), email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim(), role = document.getElementById("role").value;
  var text = document.getElementById("message").value.trim(), msg = document.getElementById("msg");
  msg.style.color = "#9e2a2b";
  if (!name || !email || !role || !text) return (msg.innerHTML = "Please fill all required fields (*)."), false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (msg.innerHTML = "Enter a valid email address."), false;
  if (phone && !/^[0-9]{10}$/.test(phone)) return (msg.innerHTML = "Phone must be exactly 10 digits."), false;
  if (text.length < 15) return (msg.innerHTML = "Message must be at least 15 characters."), false;
  msg.style.color = "#1e6030"; msg.innerHTML = "Thank you, " + name + "! Your message has been submitted.";
  document.getElementById("contactForm").reset(); return false;
}
