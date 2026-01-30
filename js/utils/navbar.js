import { reloadCart } from "/js/utils/cart.js";

var navToggle = document.getElementById("nav-toggle");
var navMainLinks = document.getElementById("nav-main-links");
navToggle.onclick = () => {
  if (navMainLinks.classList.contains("hide")) {
    navMainLinks.style.transform = "translateX(-100%)";
  } else {
    navMainLinks.style.transform = "translateX(0)";
  }
  navMainLinks.classList.toggle("hide");
};

var navCartBtn = document.getElementById("nav-cart-btn");
var closeCart = document.getElementById("close-cart");
var cartSidebar = document.getElementById("cart-sidebar");
// var cartSidebarContainer = document.getElementById("cart-sidebar-container");

navCartBtn.onclick = () => {
  cartSidebar.classList.remove("hide");
};

closeCart.onclick = () => {
  cartSidebar.classList.add("hide");
  // cartSidebarContainer.style.display='none';
};

// reload cart
reloadCart();

// navbar during scroll
var navbar = document.getElementById("navbar");
var handleScroll = () => {
  navbar.classList.toggle("active", window.scrollY > 102);
};

console.log(document.location);

if (
  document.location.pathname === "/index.html" ||
  document.location.pathname === "/"
) {
  window.addEventListener("scroll", handleScroll);
  handleScroll();
} else {
  navbar.classList.add("active");
  navbar.style.position = "relative";
  window.addEventListener("scroll", () => {
    if (window.scrollY < 11) {
      if (window.scrollY > 0) {
        navbar.style.transform = "translateY(5%)";
        navbar.style.position = "fixed";
        setTimeout(() => {
          navbar.style.transform = "translateY(0%)";
          navbar.style.transform = "none";
        }, 200);
        return;
      }
      navbar.style.position = "relative";
    }
  });
}
