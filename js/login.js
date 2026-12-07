let password = document.getElementById("password");
let icon = document.getElementById("icon");
function clickon() {
  if (!password || !icon) return;
  if (password.type == "password") {
    password.type = "text";
    icon.className = "bx bx-show";
  } else {
    password.type = "password";
    icon.className = "bx bx-hide";
  }
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const user = {
      username: formData.get("username"),
      password: formData.get("password"),
    };

    const apiBase = window.DELISH_API_BASE || "http://localhost:5000";

    try {
      const res = await fetch(`${apiBase}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await res.json();
      alert(data.message || data.error);

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "home.html";
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Unable to reach the server. Please try again.");
    }
  });
}
