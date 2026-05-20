
import menuFunc from "./menu.js";
import aboutFunc from "./about.js";
import homeFunc from "./home.js";

const container = document.querySelector(".content");
const menuBtn = document.querySelector(".menu");
const aboutBtn = document.querySelector(".about");
const homeBtn = document.querySelector(".home");
const header = document.createElement("h1");
header.textContent = "The irshad restaurant";

container.appendChild(header);

function displayPage(pageFunc) {
    container.innerHTML = "";
    container.appendChild(pageFunc());
}

menuBtn.addEventListener("click", () => {
    displayPage(menuFunc);
});

homeBtn.addEventListener("click", () => {
    displayPage(homeFunc);
});

aboutBtn.addEventListener("click", () => {
    displayPage(aboutFunc);
});