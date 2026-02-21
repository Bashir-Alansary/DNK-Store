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


// dark mode
const body = document.querySelector('body');
const modeBtn = document.querySelector('.mode-btn');
const modeIcon = document.querySelector('.mode-icon');
const indicator = document.querySelector('.indicator'); 

function store(value){
  localStorage.setItem('darkmode', value);
}

function load(){
  const darkmode = localStorage.getItem('darkmode');

  if(!darkmode){
    store(false);
    modeIcon.classList.add('fa-sun');
  } else if( darkmode == 'true'){ 
    body.classList.add('darkmode');
    modeIcon.classList.add('fa-moon');
    indicator.style.transform = 'translateX(25px)'; 
  } else if(darkmode == 'false'){ 
    modeIcon.classList.add('fa-sun');
    indicator.style.transform = 'translateX(0px)';
  }
}

load();

modeBtn.addEventListener('click', () => {

  body.classList.toggle('darkmode');
  modeIcon.classList.add('animated');
  const isDark = body.classList.contains('darkmode');
  
  store(isDark);

  if (isDark) {
    indicator.style.transform = 'translateX(25px)';
    modeIcon.classList.replace('fa-sun', 'fa-moon');
  } else {
    indicator.style.transform = 'translateX(0px)'; 
    modeIcon.classList.replace('fa-moon', 'fa-sun');
  }

  setTimeout(() => {
    modeIcon.classList.remove('animated');
  }, 500);
});