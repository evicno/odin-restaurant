
import castlePhoto from "../images/chateau.jpeg";
import facebook from "../images/facebook-logo.png";
import call from "../images/call.png";
import location from "../images/location.png";
import email from "../images/mail.png";

const content = document.querySelector("#content");

// Add information to contact section
function addInfo(info, div) {
    const information = document.createElement("p");
    information.textContent = info;
    div.appendChild(information);
}

function loadContent() {
    // Add image with caption and credit
    const figure = document.createElement("figure");
    const photo = document.createElement("img");
    const castleCaption = document.createElement("figcaption");
    let caption = "Château de Challain-La-Potherie";
    photo.src = castlePhoto;
    photo.alt = caption;
    const photoCredit = document.createElement("p");
    const creditLink = document.createElement("a");
    creditLink.href = "https://creativecommons.org/licenses/by-sa/3.0";
    creditLink.textContent = "CC BY-SA 3.0";
    creditLink.target = "_blank";
    creditLink.rel = "noopener noreferrer";
    photoCredit.append("Crédit photo : Thomasz0241, ", creditLink, ", via Wikimedia Commons");
    castleCaption.append(caption);
    castleCaption.appendChild(photoCredit);
    figure.appendChild(photo);
    figure.appendChild(castleCaption);
    content.appendChild(figure);

    // Add contact information
    const contact = document.createElement("div");
    contact.classList.add("contact");

    // Address
    const address = document.createElement("div");
    address.classList.add("address");
    const addressIcon = document.createElement("img");
    addressIcon.classList.add("icon");
    addressIcon.src = location;
    address.appendChild(addressIcon);
    const addressContent = document.createElement("div");
    addressContent.classList.add("address-content");
    addInfo("2, Rue de la Fontaine", addressContent);
    addInfo("49440 CHALLAIN-LA-POTHERIE", addressContent);
    addInfo("FRANCE", addressContent);
    address.appendChild(addressContent);
    contact.appendChild(address);

    // Phone
    const phone = document.createElement("div");
    phone.classList.add("phone");
    const phoneIcon = document.createElement("img"); 
    phoneIcon.classList.add("icon");
    phoneIcon.src = call;
    phone.appendChild(phoneIcon);
    addInfo("+33 2 41 92 42 34", phone);
    contact.appendChild(phone);

    // Mail
    const mail = document.createElement("div");
    mail.classList.add("mail");
    const mailIcon = document.createElement("img");
    mailIcon.classList.add("icon");
    mailIcon.src = email;
    mail.appendChild(mailIcon);
    addInfo("braudromain@yahoo.com", mail);
    contact.appendChild(mail);
    
    // Facebook
    const social = document.createElement("div");
    social.classList.add("social");
    const facebookIcon = document.createElement("img");
    facebookIcon.classList.add("icon");
    facebookIcon.src = facebook;
    social.appendChild(facebookIcon);
    const link = document.createElement("a");
    const linkText = document.createTextNode("Restaurant Le Relais du Château");
    link.setAttribute("href", "https://www.facebook.com/profile.php?id=61571440995562");
    link.appendChild(linkText);
    social.appendChild(link);
    contact.appendChild(social);
    content.appendChild(contact);
}

export const loadAbout = () => {
    content.replaceChildren();
    content.setAttribute("data-page", "about");
    loadContent();
};

