import { loader } from "/js/utils/loader.js";
import { getProductByID } from "/js/utils/product.js";

const params = new URLSearchParams(window.location.search);
const productID = Number(params.get("id")); // ✅ صح
console.log(productID);

const product = getProductByID(productID);
console.log(product);// للتأكد من البيانات

// 3️⃣ عرض اسم المنتج والسعر والصورة الرئيسية
document.querySelector(".product-title").textContent = product.name;
document.querySelector(".product-price").innerHTML = `${product.price} <span class="shipping-note">+ Free Shipping</span>`;
document.querySelector(".mainImge img").src = product.images?.[0] || "";

// 4️⃣ عرض الصور الصغيرة (thumbnails)
const thumbnailsContainer = document.querySelector(".product-image-thumbnails");
thumbnailsContainer.innerHTML = ""; // نمسح أي صور موجودة مسبقًا

product.images?.forEach((imgSrc, index) => {
  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = `${product.name} ${index + 1}`;
  img.addEventListener("click", () => {
    document.querySelector(".mainImge img").src = imgSrc;
  });
  thumbnailsContainer.appendChild(img);
});

// 5️⃣ عرض ألوان المنتج
const colorsContainer = document.querySelector(".product-colors");
colorsContainer.innerHTML = ""; // نمسح القديم

product.variations?.forEach(variation => {
  const colorDiv = document.createElement("div");
  colorDiv.className = `color color-${variation.color.toLowerCase()}`;
  colorDiv.dataset.color = variation.color;
  colorsContainer.appendChild(colorDiv);

  colorDiv.addEventListener("click", () => {
    // تحديد اللون
    colorsContainer.querySelectorAll(".color")
      .forEach(c => c.classList.remove("selected"));
    colorDiv.classList.add("selected");

    // تغيير الصورة
    document.querySelector(".mainImge img").src = variation.image;

    // تغيير السعر
    document.querySelector(".product-price").innerHTML =
      `$${variation.price} <span class="shipping-note">+ Free Shipping</span>`;
  });
});


// 6️⃣ تحميل الـ nav والـ footer
await loader("nav", {
    "background-color":"rebeccapurple"
});
await loader("footer");
