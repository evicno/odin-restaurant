import "./styles.css";
import { loadInitPage } from "./modules/initial-page-load.js";
import { loadMenu } from "./modules/menu.js";
import { loadAbout } from "./modules/about.js";
import { loadHome } from "./modules/home.js";

loadInitPage();

function loadPage(id) {
    if (id == "menuBtn") {
        loadMenu();
    };
    if (id == "aboutBtn") {
        loadAbout();
    }
    if (id == "homeBtn") {
        loadHome();
    }

}

function resetButtons() {
    buttons.forEach((button) => {
        button.classList.remove("clicked");
    })
}

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        resetButtons();
        loadPage(button.id);
        button.classList.add("clicked");
    })
})