const reportList = document.getElementById("reportList");
const clearAllBtn = document.getElementById("clearAllBtn");
const themeToggle = document.getElementById("themeToggle");
const switchLabel = document.querySelector(".switch-label");

// Change this to your backend URL
const API_URL = "http://localhost:5000";
let adminPassword = null;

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

// Check if admin is authenticated
async function checkAdminAuth() {
  if (!adminPassword) {
    adminPassword = prompt("Enter admin password:");
    if (!adminPassword) {
      alert("Password required to access admin page!");
      window.location.href = "index.html";
      return false;
    }

    try {
      const response = await fetch(`${API_URL}/api/verify-admin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ password: adminPassword })
      });

      const data = await response.json();

      if (!data.success) {
        alert("Wrong password!");
        adminPassword = null;
        return false;
      }
      return true;
    } catch (error) {
      alert("Error connecting to server!");
      console.error(error);
      return false;
    }
  }
  return true;
}

async function loadReportsFromServer() {
  if (!await checkAdminAuth()) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/reports`, {
      method: "GET",
      headers: {
        "x-admin-password": adminPassword
      }
    });

    if (!response.ok) {
      alert("Unauthorized! Wrong password.");
      adminPassword = null;
      loadReportsFromServer();
      return;
    }

    const reports = await response.json();

    if (reports.length === 0) {
      reportList.innerHTML = "<p>No reports found.</p>";
      return;
    }

    reportList.innerHTML = "";

    reports.forEach((report) => {
      const div = document.createElement("div");
      div.classList.add("report");

      // Use textContent to prevent XSS
      const h3 = document.createElement("h3");
      h3.textContent = report.name;

      const p = document.createElement("p");
      p.textContent = report.message;

      const small = document.createElement("small");
      small.textContent = `Submitted: ${report.time}`;

      const btn = document.createElement("button");
      btn.className = "delete-btn";
      btn.textContent = "Delete";
      btn.onclick = () => deleteReport(report.id);

      div.appendChild(h3);
      div.appendChild(p);
      div.appendChild(small);
      div.appendChild(btn);

      reportList.appendChild(div);
    });
  } catch (error) {
    reportList.innerHTML = "<p style='color: red;'>Error loading reports. Make sure backend is running!</p>";
    console.error(error);
  }
}

function deleteReport(id) {
  if (confirm("Delete this report?")) {
    deleteReportFromServer(id);
  }
}

async function deleteReportFromServer(id) {
  try {
    const response = await fetch(`${API_URL}/api/reports/${id}`, {
      method: "DELETE",
      headers: {
        "x-admin-password": adminPassword
      }
    });

    if (!response.ok) {
      alert("Error deleting report");
      return;
    }

    loadReportsFromServer();
  } catch (error) {
    alert("Error deleting report");
    console.error(error);
  }
}

clearAllBtn.addEventListener("click", async function () {
  if (confirm("Are you sure you want to delete ALL reports?")) {
    try {
      const response = await fetch(`${API_URL}/api/reports`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminPassword}`
        }
      });

      if (!response.ok) {
        alert("Error deleting reports");
        return;
      }

      loadReportsFromServer();
    } catch (error) {
      alert("Error deleting reports");
      console.error(error);
    }
  }
});

loadReportsFromServer();