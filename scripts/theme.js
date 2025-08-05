// theme.js
const toggleBtn = document.getElementById("toggle-theme");

function applySavedTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light") {
    document.body.classList.add("light-mode");
    toggleBtn.classList.add("on");
  }
}

toggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-mode");
  toggleBtn.classList.toggle("on", isLight);
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

applySavedTheme();
