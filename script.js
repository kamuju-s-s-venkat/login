function togglePassword() {
  const passwordField = document.getElementById("password");
  passwordField.type = (passwordField.type === "password") ? "text" : "password";
}

function toggleSignupPassword() {
  const passwordField = document.getElementById("signup-password");
  passwordField.type = (passwordField.type === "password") ? "text" : "password";
}

function showSignup() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("signup-form").style.display = "block";
}

function showLogin() {
  document.getElementById("signup-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

// ✅ Signup Form Handling
document.getElementById("signup-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;

  if (!name || !email || !password || !confirm) {
    alert("Please fill out all fields.");
    return;
  }
  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  // Save to localStorage
  localStorage.setItem("signupName", name);
  localStorage.setItem("signupEmail", email);
  localStorage.setItem("signupPassword", password);
  localStorage.setItem("signupDate", new Date().toLocaleString()); // store signup time

  alert("Signup successful! 🎉 Please login.");
  showLogin();
});

// ✅ Login Form Handling
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const storedEmail = localStorage.getItem("signupEmail");
  const storedPassword = localStorage.getItem("signupPassword");

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  if (email === storedEmail && password === storedPassword) {
    // Store login time
    localStorage.setItem("lastLogin", new Date().toLocaleString());
    // Redirect to success page
    window.location.href = "success.html";
  } else {
    alert("Invalid email or password!");
  }
});
