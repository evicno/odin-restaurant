const content = document.querySelector("#content");

function loadContent() {
    const main = document.createElement("div");
    main.textContent = "About";
    content.appendChild(main);
}

export const loadAbout = () => {
    content.replaceChildren();
    loadContent();
};