const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = {
      fullName: document.querySelector("input[name='fullName']").value.trim(),
      username: document.querySelector("input[name='username']").value.trim(),
      mobile: document.querySelector("input[name='mobile']").value.trim(),
      email: document.querySelector("input[name='email']").value.trim(),
      password: document.querySelector("input[name='password']").value,
    };

    const apiBase = window.DELISH_API_BASE || "http://localhost:5000";

    try {
      const response = await fetch(`${apiBase}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      alert(result.message || result.error);

      if (response.ok) {
        window.location.href = "login.html";
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong! Please try again.");
    }
  });
}
