const menuOpenButton = document.querySelector("#open-btn");
const menuCloseButton = document.querySelector("#close-btn");

menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => menuOpenButton.click
    ());