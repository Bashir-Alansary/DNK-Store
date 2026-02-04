import { loader } from "/js/utils/loader.js";
import {
  getAllProducts,
  getProductsByPriceRange,
  getPrice,
  getFeaturedProducts,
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

// Best Sellers Sidebar Rendering
function renderBestSellers() {
  const bestSellersContainer = document.querySelector(".our-best-sellers-list");
  if (!bestSellersContainer) return;

  const featured = getFeaturedProducts().slice(0, 5); // Show top 5
  bestSellersContainer.innerHTML = "";

  featured.forEach(product => {
    const li = document.createElement("li");
    li.className = "best-seller-item";

    // Calculate rating stars
    let ratingStars = "";
    const rating = Math.round(product.rating || 5);
    for (let i = 1; i <= 5; i++) {
      ratingStars += `<i class="fa-${i <= rating ? 'solid' : 'regular'} fa-star star"></i>`;
    }

    li.innerHTML = `
      <a href="/pages/product.html?id=${product.id}" class="product-img">
          <img width="64" height="64" src="${product.images[0]}" alt="${product.name}" />
      </a>

      <div class="best-seller-info">
          <a href="/pages/product.html?id=${product.id}">
              <h3 class="product-name">${product.name}</h3>
          </a>

          <div class="rating">
              ${ratingStars}
          </div>

          <div class="price">
              <span class="current-price">${product.price}</span>
          </div>
      </div>
    `;
    bestSellersContainer.appendChild(li);
  });
}

renderBestSellers();
