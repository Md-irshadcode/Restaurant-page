import "./home.css"

export default function homeFunc() {
    const div = document.createElement("div");
    div.classList.add("home-container");
    div.textContent = `Hello welcome home page of irshad restaurant`;
    return div;
}