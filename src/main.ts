import "./style.css";
import { getData } from "./request";
import { updateUI } from "./updateUI";
import initTheme from "./theme";

initTheme();

const searchForm = document.querySelector<HTMLFormElement>(".search")!;
const searchInput = document.querySelector<HTMLInputElement>(".search__input")!;

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = searchInput.value.trim();
  if (!username) {
    alert("Username kiriting!");
    return;
  }

  getData("https://api.github.com/users/" + username)
    .then((data) => {
      console.log(data);
      updateUI(data);
    })
    .catch((error) => {
      console.log(error);
      alert("User topilmadi!");
    });

  searchInput.value = ""; // inputni tozalash
});
