import restaurantPhoto from "../images/restaurant.webp";


function createHeader() {
    const header = document.querySelector("header");
    const headerLogo = document.createElement("div");
    headerLogo.classList.add("logo");
    headerLogo.textContent = "Restaurant Le Relais du Château";
    header.appendChild(headerLogo);
    header.appendChild(createNav());
}

function createNav() {
    const nav = document.createElement("nav");
    const homeButton = createButton("Accueil", "homeBtn");
    nav.appendChild(homeButton);
    const menuButton = createButton("Menu", "menuBtn");
    nav.appendChild(menuButton);
    const aboutButton = createButton("À propos", "aboutBtn");
    nav.appendChild(aboutButton);
    return nav;
}

function createButton(name, id) {
    const button = document.createElement("button");
    button.id = id;
    button.textContent = name;
    return button;
}

function createContent() {
    const content = document.querySelector("#content");
    // Add introduction 
    const intro = document.createElement("div");
    intro.classList.add("intro");
    intro.textContent = `Petit restaurant avec un esprit bistrot authentique dans le petit village de Challain-la-Potherie,
    face à son château néogothique connu internationalement.`
    content.appendChild(intro);

    // Add new div for text and image
    const mainContent = document.createElement("div");
    mainContent.classList.add("main");

    // Add text
    const description = document.createElement("p");
    description.textContent = `Face au château de Challain-la-Potherie,
    Le Relais du Château vous propose une cuisine traditionnelle
    tous les midis du lundi au vendredi.`;
    mainContent.appendChild(description);

    // Add image with caption
    const figure = document.createElement("figure");
    const restaurantImage = document.createElement("img");
    const restaurantCaption = document.createElement("figcaption");
    let caption = "De gauche à droite, Tiphaine Buzon, seconde de cuisine, Aurélien Cosson, chef de cuisine, Samantha Relet, responsable de salle, et Romain Braud, le patron du bar-restaurant « Le Relais du Château ».";
    restaurantImage.src = restaurantPhoto;
    restaurantImage.alt = caption;
    restaurantCaption.textContent = caption;  
    figure.appendChild(restaurantImage);
    figure.appendChild(restaurantCaption);
    mainContent.appendChild(figure);  
    content.appendChild(mainContent);

    return content;
};   

function createFooter() {
    const footer = document.createElement("footer");

    // Add credit
    const credit = document.createElement("div");
    credit.classList.add("credit");
    credit.textContent = "© Crédit photo : Restaurant Le Relais du Château";
    footer.appendChild(credit);

    return footer
}

export const loadInitPage = () => {
    createHeader();
    createContent();
    const footer = createFooter();
    document.body.appendChild(footer);
};

export { createContent }          