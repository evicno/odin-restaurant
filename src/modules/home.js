import { createContent } from "./initial-page-load";

const content = document.querySelector("#content");

export const loadHome = () => {
    content.replaceChildren();
    createContent();
};