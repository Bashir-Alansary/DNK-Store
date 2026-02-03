import { loader } from "/js/utils/loader.js";
import {
  getAllProducts,
  getProductsByPriceRange,
  getPrice,
} from "/js/utils/product.js";
import { createProductCard } from "/js/utils/productcard.js";

await loader("nav");
await loader("footer");

const rangeInput = document.querySelectorAll(".range-slider input"),
  priceInput = document.querySelectorAll(".price-input input"),
  progress = document.querySelector(".range-slider .progress"),
  productsContainer = document.querySelector(".products-items"),
  shownItemSelect = document.getElementById("shown-item"),
  sortItemSelect = document.getElementById("sort-item");

let priceGap = 50;
let allProducts = getAllProducts();
let currentLimit = 12; // Default from HTML
let currentSort = "featured";

function renderProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach((product) => {
    const card = createProductCard(product.id);
    productsContainer.appendChild(card);
  });
}

function updateView() {
  let minVal = parseInt(rangeInput[0].value);
  let maxVal = parseInt(rangeInput[1].value);

  let filteredProducts = getProductsByPriceRange(minVal, maxVal, allProducts);

  if (currentSort === "price-low-to-high") {
    filteredProducts.sort((a, b) => getPrice(a.price) - getPrice(b.price));
  } else if (currentSort === "price-high to low") {
    filteredProducts.sort((a, b) => getPrice(b.price) - getPrice(a.price));
  } else if (currentSort === "newest") {
    filteredProducts.sort((a, b) => b.id - a.id);
  }

  if (currentLimit !== "all") {
    filteredProducts = filteredProducts.slice(0, parseInt(currentLimit));
  }

  renderProducts(filteredProducts);
}

updateView();

shownItemSelect.addEventListener("change", (e) => {
  currentLimit =
    e.target.value === "all" ? "all" : parseInt(e.target.value.match(/\d+/)[0]); // Extract number from "12 item"
  updateView();
});

sortItemSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  updateView();
});

rangeInput.forEach((input) => {
  input.addEventListener("input", (e) => {
    let minVal = parseInt(rangeInput[0].value),
      maxVal = parseInt(rangeInput[1].value);

    if (maxVal - minVal < priceGap) {
      if (e.target.className === "range-min") {
        rangeInput[0].value = maxVal - priceGap;
      } else {
        rangeInput[1].value = minVal + priceGap;
      }
    } else {
      priceInput[0].value = minVal;
      priceInput[1].value = maxVal;
      progress.style.left = (minVal / rangeInput[0].max) * 100 + "%";
      progress.style.right = 100 - (maxVal / rangeInput[1].max) * 100 + "%";

      updateView();
    }
  });
});

const sidebar = document.querySelector(".side-bar");
const openBtn = document.querySelector(".filter-open-btn");
const closeBtn = document.querySelector(".hide-button");
const filterBtn = document.getElementById("filter-btn");

filterBtn.addEventListener("click", function () {
  sidebar.classList.add("active");
});

// close sidebar
closeBtn.addEventListener("click", function () {
  sidebar.classList.remove("active");
});
