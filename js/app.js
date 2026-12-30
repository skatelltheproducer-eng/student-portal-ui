const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");
const pageTitle = document.getElementById("pageTitle");
const photoInput = document.getElementById("photoInput");
const studentPhoto = document.getElementById("studentPhoto");
const editProfileBtn = document.getElementById("editProfileBtn");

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
  };
  reader.readAsDataURL(file);
});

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
    const name = document.querySelector('[data-field="name"]').textContent.trim() || "STUDENT";
    document.getElementById("cardName").textContent = name;
    document.getElementById("sidebarName").textContent = name;
    document.getElementById("welcomeText").textContent = `Welcome, ${name}`;
  }
});