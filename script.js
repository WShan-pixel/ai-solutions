const learnMoreBtn = document.getElementById("learnMoreBtn");

if (learnMoreBtn) {
  learnMoreBtn.addEventListener("click", function () {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

function getStoredContacts() {
  return JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
}

function saveContactSubmission(submission) {
  const existing = getStoredContacts();
  existing.push(submission);
  localStorage.setItem("contactSubmissions", JSON.stringify(existing));
}


// Store contact form submissions in memory (front-end only, not saved on refresh)
const contactSubmissions = [];

// Update Contact Form Submissions table in admin dashboard
function updateContactTable() {
  const tbody = document.getElementById("contactTableBody");
  if (!tbody) return;

  if (contactSubmissions.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No contact submissions yet.</td></tr>';
    return;
  }

  tbody.innerHTML = "";

  contactSubmissions.forEach((sub) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${sub.name}</td>
      <td>${sub.email}</td>
      <td>${sub.phone}</td>
      <td>${sub.company}</td>
      <td>${sub.country}</td>
      <td>${sub.jobTitle}</td>
      <td>${sub.jobDetail}</td>
    `;
    tbody.appendChild(row);
  });
}
/* ---------------- Contact Form Handling ---------------- */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const company = document.getElementById("company").value.trim();
    const country = document.getElementById("country").value.trim();
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const jobDetail = document.getElementById("jobDetail").value.trim();

    if (!name || !email || !phone || !company || !country || !jobTitle || !jobDetail) {
      if (formStatus) {
        formStatus.textContent = "Please fill out all required fields.";
        formStatus.style.color = "#f97373";
      }
      return;
    }

    // Add submission to in-memory list
    contactSubmissions.push({
      name,
      email,
      phone,
      company,
      country,
      jobTitle,
      jobDetail,
    });

    // Update admin dashboard table
    updateContactTable();

    // Hide form, show success message
    contactForm.classList.add("hidden");
    if (contactSuccess) {
      contactSuccess.classList.remove("hidden");
    }
  });
}





// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- Admin Login Logic (Demo Only) ---------------- */

const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginStatus = document.getElementById("adminLoginStatus");
const adminLoginBox = document.getElementById("adminLoginBox");
const adminPanel = document.getElementById("adminPanel");
const adminNameSpan = document.getElementById("adminName");
const logoutBtn = document.getElementById("logoutBtn");

// Demo credentials (front-end only, NOT secure)
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "admin123";

adminLoginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("adminUsername").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    // Successful login
    adminLoginStatus.textContent = "";
    adminNameSpan.textContent = username;

    adminLoginBox.classList.add("hidden");
    adminPanel.classList.remove("hidden");
  } else {
    // Failed login
    adminLoginStatus.textContent = "Invalid username or password.";
    adminLoginStatus.style.color = "#f97373";
  }
});

// Logout button
logoutBtn.addEventListener("click", function () {
  adminPanel.classList.add("hidden");
  adminLoginBox.classList.remove("hidden");
  adminLoginStatus.textContent = "";
  adminLoginForm.reset();
});


