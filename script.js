const priceLabel = document.querySelector("#price");
const cartMessage = document.querySelector("#cart-message");
const sizeOptions = [...document.querySelectorAll(".size-option")];

sizeOptions.forEach((option) => {
  option.addEventListener("click", () => {
    sizeOptions.forEach((item) => item.classList.remove("selected"));
    option.classList.add("selected");
    priceLabel.textContent = `${Number(option.dataset.price).toFixed(2).replace(".", ",")} €`;
    cartMessage.textContent = "";
  });
});

document.querySelectorAll(".type-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".type-option").forEach((item) => item.classList.remove("selected"));
    option.classList.add("selected");
  });
});

document.querySelector("#add-to-cart").addEventListener("click", () => {
  const selectedSize = document.querySelector(".size-option.selected");
  cartMessage.textContent = `${selectedSize.dataset.size} προστέθηκε στο καλάθι.`;
});

const deliveryOptions = [...document.querySelectorAll(".delivery-option")];
const deliverySelection = document.querySelector("#delivery-selection");

deliveryOptions.forEach((option) => {
  option.addEventListener("click", () => {
    deliveryOptions.forEach((item) => {
      const selected = item === option;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    deliverySelection.textContent = `Επιλέχθηκε: ${option.dataset.delivery}`;
  });
});

document.querySelectorAll(".section-toggle, .faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));

    if (button.classList.contains("section-toggle")) {
      document.querySelector(`#${button.getAttribute("aria-controls")}`).hidden = expanded;
    } else {
      button.closest(".faq-item").classList.toggle("open", !expanded);
    }
  });
});

document.querySelectorAll(".thumb").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".thumb.active").classList.remove("active");
    button.classList.add("active");
    const productImage = document.querySelector("#product-image");
    productImage.src = button.dataset.image;
    productImage.alt = button.dataset.alt;
  });
});

const productStrip = document.querySelector("#product-strip");
document.querySelector("#next-products").addEventListener("click", () => {
  productStrip.scrollBy({ left: productStrip.clientWidth * 0.8, behavior: "smooth" });
});
document.querySelector("#prev-products").addEventListener("click", () => {
  productStrip.scrollBy({ left: -productStrip.clientWidth * 0.8, behavior: "smooth" });
});

document.querySelectorAll(".related-add").forEach((button) => {
  button.addEventListener("click", () => {
    button.textContent = "Προστέθηκε ✓";
    window.setTimeout(() => {
      button.textContent = "Πρόσθεσε στο καλάθι";
    }, 1800);
  });
});
