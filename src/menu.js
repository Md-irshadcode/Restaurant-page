import "./menu.css";

export default function menuFunc() {
    const div = document.createElement("div");
    div.classList.add("menu-container");

    const title = document.createElement("h2");
    title.textContent = "Hello welcome to Irshad Restaurant, here is the menu";

    const ul = document.createElement("ul");
    const items = ["Pizza", "Biryani", "Chicken Chilli"];

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
    
    div.appendChild(title);
    div.appendChild(ul);

    return div;
}