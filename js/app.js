const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");
const pageTitle = document.getElementById("pageTitle");
const photoInput = document.getElementById("photoInput");
const studentPhoto = document.getElementById("studentPhoto");
const editProfileBtn = document.getElementById("editProfileBtn");
const programmeEl = document.getElementById("programmeValue");
const stageEl = document.getElementById("stageValue");
const sidebarStageEl = document.getElementById("sidebarStage");

const PROFILE_KEY = "studentPortalProfile";
const PHOTO_KEY = "studentPortalPhoto";
const FALLBACK_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="300" viewBox="0 0 240 300">' +
      '<rect width="240" height="300" fill="#a8c7ec"/>' +
      '<circle cx="120" cy="105" r="46" fill="#eef4fb"/>' +
      '<path d="M35 280c10-58 48-92 85-92s75 34 85 92z" fill="#eef4fb"/>' +
    "</svg>"
  );

function syncName(name) {
  const displayName = (name || "").trim() || "STUDENT";
  const cardName = document.getElementById("cardName");
  const sidebarName = document.getElementById("sidebarName");
  const welcomeText = document.getElementById("welcomeText");

  if (cardName) cardName.textContent = displayName;
  if (sidebarName) sidebarName.textContent = displayName;
  if (welcomeText) welcomeText.textContent = `Welcome, ${displayName}`;
}

function syncStage(stage) {
  const displayStage = (stage || "").trim() || "Y2S1";
  if (stageEl) stageEl.textContent = displayStage;
  if (sidebarStageEl) sidebarStageEl.textContent = displayStage;
}

function syncProgramme(programme) {
  const displayProgramme = (programme || "").trim() || "DEMO-1 - BACHELOR OF SCIENCE (SAMPLE)";
  if (programmeEl) programmeEl.textContent = displayProgramme;
}

studentPhoto.addEventListener("error", () => {
  if (studentPhoto.src !== FALLBACK_AVATAR) {
    studentPhoto.src = FALLBACK_AVATAR;
  }
});

function loadSavedData() {
  const savedProfile = localStorage.getItem(PROFILE_KEY);
  if (savedProfile) {
    try {
      const data = JSON.parse(savedProfile);
      document.querySelectorAll("#infoTable dd[data-field]").forEach((dd) => {
        const key = dd.dataset.field;
        if (key in data) {
          dd.textContent = data[key];
        }
      });
      syncName(data.name);
      syncProgramme(data.programme);
      syncStage(data.stage);
    } catch (err) {
      localStorage.removeItem(PROFILE_KEY);
    }
  } else {
    const initialName = document.querySelector('[data-field="name"]')?.textContent;
    syncName(initialName);
    syncProgramme(programmeEl?.textContent);
    syncStage(stageEl?.textContent);
  }

  const savedPhoto = localStorage.getItem(PHOTO_KEY);
  if (savedPhoto) {
    studentPhoto.src = savedPhoto;
  }
}

loadSavedData();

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

let editing = false;
editProfileBtn.addEventListener("click", () => {
  const fields = document.querySelectorAll("#infoTable dd[data-field]");
  const extraEditable = [programmeEl, stageEl].filter(Boolean);
  editing = !editing;
  editProfileBtn.textContent = editing ? "Save Profile" : "Update Profile";

  fields.forEach((dd) => {
    dd.contentEditable = editing ? "true" : "false";
    dd.style.background = editing ? "#fffdf5" : "transparent";
  });

  extraEditable.forEach((el) => {
    el.contentEditable = editing ? "true" : "false";
    el.style.outline = editing ? "1px dashed #d98f00" : "none";
    el.style.background = editing ? "#fffdf5" : "transparent";
  });

  if (!editing) {
    const data = {};
    fields.forEach((dd) => {
      data[dd.dataset.field] = dd.textContent.trim();
    });
    data.programme = programmeEl ? programmeEl.textContent.trim() : "";
    data.stage = stageEl ? stageEl.textContent.trim() : "";

    localStorage.setItem(PROFILE_KEY, JSON.stringify(data));
    syncName(data.name);
    syncProgramme(data.programme);
    syncStage(data.stage);
  }
});
