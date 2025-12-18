// Sidebar navigation
const navItems = document.querySelectorAll(".nav-links li");

const screens = {
  dashboard: document.getElementById("dashboardScreen"),
  upload: document.getElementById("uploadScreen"),
  report: document.getElementById("reportScreen"),
  help: document.getElementById("helpScreen")
};

const pageTitle = document.getElementById("pageTitle");

// CLICK EVENTS FOR NAV LINKS
navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const selected = item.textContent.trim();

    // Hide all screens
    Object.values(screens).forEach(s => s.classList.add("hidden"));

    // Show selected screen
    if (selected.includes("Dashboard")) {
      screens.dashboard.classList.remove("hidden");
      pageTitle.textContent = "Dashboard";
    }
    else if (selected.includes("Upload")) {
      screens.upload.classList.remove("hidden");
      pageTitle.textContent = "Upload Resume";
    }
    else if (selected.includes("Reports")) {
      screens.report.classList.remove("hidden");
      pageTitle.textContent = "Reports";
    }
    else if (selected.includes("Help")) {
      screens.help.classList.remove("hidden");
      pageTitle.textContent = "Help";
    }
  });
});


// Existing upload + analysis logic continues below…
const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("fileInput");
const analyzeBtn = document.getElementById("analyzeBtn");

const loading = document.getElementById("loading");
const result = document.getElementById("result");

let selectedFile;

uploadBox.onclick = () => fileInput.click();

fileInput.onchange = (e) => {
  selectedFile = e.target.files[0];
  uploadBox.innerHTML = `<p>✅ Selected: <strong>${selectedFile.name}</strong></p>`;
};

analyzeBtn.onclick = () => {
  if (!selectedFile) return alert("Upload a resume first!");

  loading.classList.remove("hidden");
  result.classList.add("hidden");

  setTimeout(() => {
    loading.classList.add("hidden");
    result.classList.remove("hidden");

    const score = Math.floor(Math.random() * 25) + 75;
    animateScore(score);
    loadAIText(score);

  }, 2000);
};

function animateScore(score) {
  const circle = document.getElementById("scoreCircle");
  const scoreText = document.getElementById("scoreText");

  let offset = 440 - (440 * score) / 100;
  circle.style.strokeDashoffset = offset;
  scoreText.textContent = score + "%";
}

function loadAIText(score) {
  document.getElementById("summaryText").textContent =
    "Your resume is strong with good formatting and structure.";

  document.getElementById("strengthsList").innerHTML = `
    <li>Clear layout</li>
    <li>Strong skill section</li>
    <li>Relevant keywords</li>
  `;

  document.getElementById("improveList").innerHTML = `
    <li>Use more action verbs</li>
    <li>Add measurable results</li>
    <li>Improve project descriptions</li>
  `;
}
