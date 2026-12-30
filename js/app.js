const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");
const pageTitle = document.getElementById("pageTitle");
const photoInput = document.getElementById("photoInput");
const studentPhoto = document.getElementById("studentPhoto");
const editProfileBtn = document.getElementById("editProfileBtn");

const PROFILE_KEY = "studentPortalProfile";
const PHOTO_KEY = "studentPortalPhoto";

// --- Helper: sync name across sidebar, header, and photo card ---
function syncName(name) {
  const displayName = name || "STUDENT";
  document.getElementById("cardName").textContent = displayName;
  document.getElementById("sidebarName").textContent = displayName;
  document.getElementById("welcomeText").textContent = `Welcome, ${displayName}`;
}

// --- 1. Load saved profile & photo when the page opens ---
function loadSavedData() {
  const savedProfile = localStorage.getItem(PROFILE_KEY);
  if (savedProfile) {
    const data = JSON.parse(savedProfile);
    document.querySelectorAll("#infoTable dd[data-field]").forEach((dd) => {
      const key = dd.dataset.field;
      if (key in data) {
        dd.textContent = data[key];
      }
    });
    if (data.name) syncName(data.name);
  }

  const savedPhoto = localStorage.getItem(PHOTO_KEY);
  if (savedPhoto) {
    studentPhoto.src = savedPhoto;
  }
}

loadSavedData();

// --- 2. Sidebar toggle & navigation ---
toggleSidebar.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

document.querySelectorAll("[data-section], [data-jump]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const target = el.dataset.section || el.dataset.jump;
    if (!target) return;
    if (el.dataset.jump) e.preventDefault();

    document.querySelectorAll("#mainNav .nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === target);
    });
    pageTitle.textContent = target;
  });
});

// --- 3. Save uploaded photo to localStorage ---
photoInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    studentPhoto.src = reader.result;
    try {
      localStorage.setItem(PHOTO_KEY, reader.result);
    } catch (err) {
      alert("That image is too large to save in the browser. Try a smaller photo (under ~2 MB).");
    }
  };
  reader.readAsDataURL(file);
});

// --- 4. Save edited profile fields to localStorage ---
let editing = false;
editProfileBtn.addEventListener("click", () => {
  const fields = document.querySelectorAll("#infoTable dd[data-field]");
  editing = !editing;
  editProfileBtn.textContent = editing ? "Save Profile" : "Update Profile";

  fields.forEach((dd) => {
    dd.contentEditable = editing ? "true" : "false";
    dd.style.background = editing ? "#fffdf5" : "transparent";
  });

  if (!editing) {
    const data = {};
    fields.forEach((dd) => {
      data[dd.dataset.field] = dd.textContent.trim();
    });
    localStorage.setItem(PROFILE_KEY, JSON.stringify(data));
    syncName(data.name);
  }
});
