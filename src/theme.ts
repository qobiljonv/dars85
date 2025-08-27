export default function initTheme() {
  const themeToggleBtn =
    document.querySelector<HTMLButtonElement>(".header__btn");
  const themeIcon = themeToggleBtn?.querySelector<HTMLImageElement>("img");

  const body = document.body;

  const moonIcon = "/images/moon.svg";
  const sunIcon = "/images/sun.svg";

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    if (themeIcon) themeIcon.src = sunIcon;
  } else {
    if (themeIcon) themeIcon.src = moonIcon;
  }

  themeToggleBtn?.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      if (themeIcon) themeIcon.src = sunIcon;
    } else {
      localStorage.setItem("theme", "light");
      if (themeIcon) themeIcon.src = moonIcon;
    }
  });
}
