import "./about.css";

export default function aboutFunc() {
    const div = document.createElement("div");
    div.classList.add("about-container");
    div.textContent = `This is the webpage of irshad restaurant we provide
                        wide range of dishes and cuisine.`;
    return div;
}