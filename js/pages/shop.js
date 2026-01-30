import { loader } from "/js/utils/loader.js";
await loader("nav");
await loader("footer");
const rangeInput = document.querySelectorAll(".range-slider input"),
  priceInput = document.querySelectorAll(".price-input input"),
  progress = document.querySelector(".range-slider .progress");

let priceGap = 50;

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
    }
  });
}); // select elements
const sidebar = document.querySelector(".side-bar");
const openBtn = document.querySelector(".filter-open-btn");
const closeBtn = document.querySelector(".hide-button");
const filterBtn = document.getElementById("filter-btn");

// open sidebar
filterBtn.addEventListener("click", function () {
  sidebar.classList.add("active");
});

// close sidebar
closeBtn.addEventListener("click", function () {
  sidebar.classList.remove("active");
});
