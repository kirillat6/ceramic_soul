const burger = document.querySelector(".header__burger");
const menu = document.querySelector(".menu");
const closeMenu = document.querySelector(".menu__close");

burger.addEventListener("click", () => {
	menu.style.display = "block";
	menu.style.left = "0";
});

closeMenu.addEventListener("click", () => {
	menu.style.left = "-100%";
});
