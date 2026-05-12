const feedbackForm = document.getElementById("feedbackForm");
const statusText = document.getElementById("status");
const themeToggle = document.getElementById("themeToggle");
const switchLabel = document.querySelector(".switch-label");

// Change this to your backend URL
const API_URL = "http://localhost:5000";

function applyTheme(theme) {
  document.body.classList.toggle("night-mode", theme === "night");
  if (themeToggle) {
    themeToggle.checked = theme === "night";
  }
  if (switchLabel) {
    switchLabel.textContent = theme === "night" ? "Day Mode" : "Night Mode";
  }
}

function toggleTheme() {
  const nextTheme = themeToggle.checked ? "night" : "light";
  localStorage.setItem("theme", nextTheme);
  applyTheme(nextTheme);
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("change", toggleTheme);
}

feedbackForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  // Client-side validation
  if (message.length < 5) {
    statusText.style.color = "red";
    statusText.textContent = "Message must be at least 5 characters.";
    return;
  }

  if (message.length > 300) {
    statusText.style.color = "red";
    statusText.textContent = "Message must be less than 300 characters.";
    return;
  }

  try {
    // Send to backend
    const response = await fetch(`${API_URL}/api/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name || "Anonymous",
        message: message
      })
    });

    const data = await response.json();

    if (!response.ok) {
      statusText.style.color = "red";
      statusText.textContent = data.error || "Error submitting feedback";
      return;
    }

    statusText.style.color = "green";
    statusText.textContent = "Feedback submitted successfully!";
    feedbackForm.reset();
  } catch (error) {
    statusText.style.color = "red";
    statusText.textContent = "Error connecting to server. Make sure backend is running!";
    console.error(error);
  }
});