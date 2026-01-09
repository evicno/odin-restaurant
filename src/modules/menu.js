const content = document.querySelector("#content");

function addOu(div) {
    const ou = document.createElement("p");
    ou.classList.add("ou");
    ou.textContent = "ou";
    div.appendChild(ou);
}

function addTitle(course, name) {
    const title = document.createElement("h2");
    title.classList.add("title");
    title.textContent = name;
    course.appendChild(title);
}

function addPlate(course, name) {
    const plate = document.createElement("p");
    plate.classList.add("plate");
    plate.textContent = name;
    course.appendChild(plate);
}

function loadContent() {
    const main = document.createElement("div");
    main.classList.add("menu");
    // Add date
    const date = document.createElement("h1");
    date.classList.add("date");
    date.textContent = "Menu du 24 octobre 2025";
    main.appendChild(date);

    // Add entree
    const entree = document.createElement("div");
    entree.classList.add("entree");
    addTitle(entree, "Entrées");
    addPlate(entree, "Salade de Gésiers Confits");
    addOu(entree);
    addPlate(entree, "Feuilleté Jambon & Emmental");
    main.appendChild(entree);

    // Add plat
    const plat = document.createElement("div");
    plat.classList.add("plat");
    addTitle(plat, "Plats");
    addPlate(plat, "Côte de Boeuf Sauce du Chef");
    addOu(plat);
    addPlate(plat, "Coeur de Merlu Beurre Blanc");
    main.appendChild(plat);

    // Add accompagnement
    const accompagnement = document.createElement("div");
    accompagnement.classList.add("accompagnement");
    addPlate(accompagnement, "Frites Maison");
    addOu(accompagnement);
    addPlate(accompagnement, "Pommes de Terre Grenailles");
    addOu(accompagnement);
    addPlate(accompagnement, "Purée de Patates Douces");
    main.appendChild(accompagnement);

    // Add dessert
    const dessert = document.createElement("div");
    dessert.classList.add("dessert");
    addTitle(dessert, "Desserts");
    addPlate(dessert, "Café Gourmand +1,60€");
    addOu(dessert);
    addPlate(dessert, "Assiette de Fromages");
    addOu(dessert);
    addPlate(dessert, "Cookie Choco Noisette");
    addOu(dessert);
    addPlate(dessert, "Tarte Myrtille");
    main.appendChild(dessert);

    // Add price
    const price = document.createElement("div");
    price.classList.add("price");
    price.textContent = "Menu à 17,50€";
    main.appendChild(price);
    content.appendChild(main);
}

export const loadMenu = () => {
    content.replaceChildren();
    content.setAttribute("data-page", "menu");
    loadContent();
};