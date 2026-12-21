(() => {
  const toggle = document.getElementById("theme-toggle");
  const storageKey = "portfolio-theme";
  const root = document.body;

  function applyTheme(theme) {
    const light = theme === "light";
    root.classList.toggle("light-theme", light);
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(light));
      toggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
      toggle.innerHTML = light
        ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-sun" aria-hidden="true"></i>';
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(storageKey) || "dark";
  } catch (error) {
    // Theme switching still works for this visit when storage is unavailable.
  }
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const nextTheme = root.classList.contains("light-theme") ? "dark" : "light";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(storageKey, nextTheme);
      } catch (error) {
        // Keep the selected theme active for the current page.
      }
    });
  }
})();