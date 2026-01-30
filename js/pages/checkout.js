import { loader } from "/js/utils/loader.js";

let navbar = await loader("nav");
navbar.querySelector("img").src = "/assets/images/google-play.png";
await loader("footer");

let country_and_states;
let country_list;
let state_list;
let req = new XMLHttpRequest();
req.open("GET", "/assets/data/countries.json", true);
req.send();
req.onreadystatechange = function () {
  if (req.readyState == 4 && req.status == 200) {
    country_and_states = JSON.parse(req.responseText);
    country_list = country_and_states.country;
    state_list = country_and_states.states;
    create_country_selection();
    create_states_selection();
    RefreshCountryBoxes();
  }
};

let notesBox = document.querySelector("textarea[name='notes']");
notesBox.addEventListener("input", function () {
  notesBox.style.height = "auto";

  if (notesBox.scrollHeight > 200) {
    notesBox.style.height = "200px";
    notesBox.style.overflowY = "auto";
  } else {
    notesBox.style.height = Math.min(notesBox.scrollHeight, 200) + "px";
    notesBox.style.overflowY = "hidden";
  }
});

let anotherAddress = document.querySelector("input[name='another-address']");
anotherAddress.addEventListener("change", function () {
  if (anotherAddress.checked) {
    let anotherAddressSection = document
      .querySelector(".address-section")
      .cloneNode(true);
    anotherAddressSection.querySelectorAll("*").forEach((element) => {
      element.classList.remove("valid");
      element.classList.remove("invalid");
      if (element.classList.contains("error")) element.remove();
    });
    anotherAddressSection.querySelector("select[name='state']").innerHTML =
      "<option disabled selected hidden value=''>State / County *</option>";
    document.querySelector(".another-address-section").innerHTML =
      anotherAddressSection.innerHTML;

    RefreshCountryBoxes();
    refreshValidation();
    updateShipment();
  } else {
    document.querySelector(".another-address-section").innerHTML = "";
  }
});

const id_state_option = document.querySelector("select[name='state']");
const id_country_option = document.querySelector("select[name='country']");

const create_country_selection = () => {
  let option = "";
  option +=
    '<option disabled selected hidden value="">Country /Reigon *</option>';
  for (const country_code in country_list) {
    option +=
      '<option value="' +
      country_code +
      '"' +
      "> " +
      country_list[country_code] +
      "</option>";
  }
  id_country_option.innerHTML = option;
};

const create_states_selection = (countryBox, stateBox) => {
  let selected_country_code = countryBox
    ? countryBox.value
    : id_country_option.value;

  let state_names = state_list[selected_country_code];

  if (!state_names) {
    id_state_option.innerHTML =
      "<option disabled selected hidden value=''>State / County *</option>";
    return;
  }

  let option = "";
  option +=
    "<option disabled selected hidden value=''>State / County *</option>";
  state_names.forEach((state) => {
    option += '<option value="' + state.name + '">' + state.name + "</option>";
  });
  if (stateBox) {
    stateBox.innerHTML = option;
    return;
  }
  id_state_option.innerHTML = option;
};

function RefreshCountryBoxes() {
  document.querySelectorAll("select[name='country']").forEach((countryBox) => {
    countryBox.addEventListener("change", () => {
      stateBox = countryBox.parentElement.parentElement.querySelector(
        "select[name='state']",
      );
      create_states_selection(countryBox, stateBox);
    });
  });
}

let erros = 0;

function checkValidation(field, fn, message) {
  function validationEvent(e) {
    if (fn) {
      if (fn(field.value)) {
        field.classList.remove("invalid");
        field.classList.add("valid");
        let errorElement = field.parentElement.querySelector("span");
        if (errorElement) {
          errorElement.remove();
          erros -= 1;
        }
      } else {
        field.classList.remove("valid");
        field.classList.add("invalid");
        let errorElement = document.createElement("span");
        errorElement.classList.add("error");
        errorElement.innerHTML = message;
        if (field.parentElement.querySelector("span")) {
          field.parentElement.querySelector("span").remove();
          erros -= 1;
        }
        field.parentElement.appendChild(errorElement);
        erros += 1;
      }
      field.classList.add("validation");
    }
    if (
      document.querySelectorAll(".error").length > 0 ||
      document.querySelectorAll("input.valid, select.valid").length !=
        document.querySelectorAll("form input[type='text'].validation , select")
          .length ||
      !document.querySelector("input[name='payment']:checked")
    ) {
      document.querySelector(".submit").disabled = true;
    } else {
      document.querySelector(".submit").disabled = false;
    }
    if (field.name == "state" || field.name == "country") {
      updateShipment();
    }
  }
  field.addEventListener("input", validationEvent);
  field.addEventListener("focus", validationEvent);
}

function refreshValidation() {
  let inputs = document.querySelectorAll(
    "form input[type='text'] ,select,form input[name='payment']",
  );
  inputs.forEach((input) => {
    if (
      input.name == "country" ||
      input.name == "state" ||
      input.name == "city" ||
      input.name == "address"
    ) {
      checkValidation(
        input,
        (value) => value.length > 0,
        "This field is required",
      );
    }
    if (input.name == "email") {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      checkValidation(
        input,
        (value) => emailRegex.test(value),
        "Please enter a valid email",
      );
    }
    if (input.name == "phone") {
      const phoneRegex = /^\d{11}$/;
      checkValidation(
        input,
        (value) => phoneRegex.test(value),
        "Please enter a valid phone number",
      );
    }
    if (input.name == "postal") {
      const postalRegex = /^\d{5}$/;
      checkValidation(
        input,
        (value) => postalRegex.test(value),
        "Please enter a valid postal code",
      );
    }
    if (input.name == "fName" || input.name == "lName") {
      const nameRegex = /^[A-Za-z]{3,20}$/;
      checkValidation(
        input,
        (value) => nameRegex.test(value),
        "Please enter a valid name (3-20 characters)",
      );
    }
    if (input.name == "payment") {
      checkValidation(input);
    }
  });
}

refreshValidation();

function updateShipment() {
  let country_inputs = document.querySelectorAll("select[name='country']");
  let state_inputs = document.querySelectorAll("select[name='state']");
  let shipment_country = country_inputs[country_inputs.length - 1].value;
  let shipment_state = state_inputs[state_inputs.length - 1].value;
  let shipping_price = document.querySelector("#shipping");
  let shipping_section = document.querySelector(".shipping-info");
  let shipping_message = document.querySelector(".shipping-info>p");

  if (shipment_country && shipment_state) {
    shipping_price.innerHTML = "$ 100";
    shipping_price.classList.remove("invalid");
    shipping_price.classList.add("valid");
    shipping_section.classList.remove("invalid");
    shipping_section.classList.add("valid");
    shipping_message.innerHTML = `
    Shipment to ${country_list[shipment_country]} ${shipment_state} will be charged $100 in addition to your order total. \n Order will be shipped within 3-5 business days.`;
  } else {
    shipping_price.innerHTML = "Select address First";
    shipping_price.classList.remove("valid");
    shipping_price.classList.add("invalid");
    shipping_section.classList.remove("valid");
    shipping_section.classList.add("invalid");
    shipping_message.innerHTML =
      "There are no shipping options available. Please ensure that your address has been entered correctly, or contact us if you need any help.";
  }
}

document.querySelector("#toggleSummary").addEventListener("click", () => {
  let cartView = document.querySelector(".cart-view");
  let toogleText = document.querySelector(".toggle-text");
  if (cartView.style.display == "flex") {
    cartView.style.display = "none";
    toogleText.innerHTML = "Show Order Summary";
  } else {
    cartView.style.display = "flex";
    toogleText.innerHTML = "Hide Order Summary";
  }
});

const mobileQuery = window.matchMedia("(max-width: 1214px)");

mobileQuery.addEventListener("change", (e) => {
  if (e.matches) {
    document
      .querySelector(".order-summary")
      .appendChild(document.querySelector(".cart-view"));
    document.querySelector(".cart-view").style.display = "none";
  } else {
    document
      .querySelector(".checkout-container")
      .appendChild(document.querySelector(".cart-view"));
    document.querySelector(".cart-view").style.display = "flex";
  }
});
