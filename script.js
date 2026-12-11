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

const typeOptions = [...document.querySelectorAll(".type-option")];

function selectPackType(type) {
  const visibleOptions = sizeOptions.filter((option) => option.dataset.packType === type);
  sizeOptions.forEach((option) => {
    option.hidden = option.dataset.packType !== type;
  });
  typeOptions.forEach((option) => {
    const selected = option.dataset.type === type;
    option.classList.toggle("selected", selected);
    option.setAttribute("aria-pressed", String(selected));
  });

  if (!visibleOptions.includes(document.querySelector(".size-option.selected"))) {
    sizeOptions.forEach((option) => option.classList.remove("selected"));
    visibleOptions[0].classList.add("selected");
    priceLabel.textContent = `${Number(visibleOptions[0].dataset.price).toFixed(2).replace(".", ",")} €`;
    cartMessage.textContent = "";
  }
}

typeOptions.forEach((option) => {
  option.addEventListener("click", () => selectPackType(option.dataset.type));
});

selectPackType(document.querySelector(".type-option.selected").dataset.type);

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

const reviewsToggle = document.querySelector("#reviews-toggle");
const reviewsPanel = document.querySelector("#reviews-panel");

reviewsToggle.addEventListener("click", () => {
  const expanded = reviewsToggle.getAttribute("aria-expanded") === "true";
  reviewsToggle.setAttribute("aria-expanded", String(!expanded));
  reviewsToggle.textContent = expanded ? "SHOW" : "HIDE";
  reviewsPanel.hidden = expanded;
});

const reviewForm = document.querySelector("#review-form");
const reviewItems = document.querySelector("#review-items");
const reviewEmpty = document.querySelector("#review-empty");
const reviewStatus = document.querySelector("#review-status");
const reviewStorageKey = "platinum-adult-chicken-reviews";
const sampleReviews = [
  {
    name: "Παράδειγμα 1",
    rating: 5,
    comment: "Στον σκύλο μου άρεσε η γεύση και η συσκευασία κλείνει εύκολα.",
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    name: "Παράδειγμα 2",
    rating: 4,
    comment: "Μου αρέσει που αναγράφονται καθαρά τα συστατικά και η ημερήσια μερίδα.",
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    name: "Παράδειγμα 3",
    rating: 5,
    comment: "Οι κροκέτες έχουν πρακτικό μέγεθος και ο σκύλος μου τις τρώει ευχάριστα.",
    createdAt: new Date().toISOString(),
    isSample: true,
  },
];
let submittedReviews = [];

function isValidReview(review) {
  return review !== null
    && typeof review === "object"
    && typeof review.name === "string"
    && Number.isInteger(review.rating)
    && review.rating >= 1
    && review.rating <= 5
    && typeof review.comment === "string"
    && typeof review.createdAt === "string"
    && Number.isFinite(Date.parse(review.createdAt));
}

function renderReviews() {
  reviewItems.replaceChildren();
  const reviewsToRender = [...sampleReviews, ...submittedReviews];
  reviewEmpty.hidden = reviewsToRender.length > 0;

  reviewsToRender.forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-item";

    const header = document.createElement("div");
    header.className = "review-item-header";
    const name = document.createElement("strong");
    name.textContent = review.name;
    if (review.isSample) {
      const sampleBadge = document.createElement("span");
      sampleBadge.className = "review-demo-badge";
      sampleBadge.textContent = "ΔΕΙΓΜΑ";
      name.append(" ", sampleBadge);
    }
    const stars = document.createElement("span");
    stars.className = "review-item-stars";
    stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    stars.setAttribute("aria-label", `${review.rating} από 5 αστέρια`);
    header.append(name, stars);

    const date = document.createElement("p");
    date.className = "review-item-date";
    date.textContent = new Intl.DateTimeFormat("el-GR", { dateStyle: "medium" }).format(new Date(review.createdAt));
    const comment = document.createElement("p");
    comment.className = "review-item-comment";
    comment.textContent = review.comment;
    card.append(header, date, comment);
    reviewItems.append(card);
  });
}

try {
  const savedReviews = window.localStorage.getItem(reviewStorageKey);
  if (savedReviews) {
    const parsedReviews = JSON.parse(savedReviews);
    if (!Array.isArray(parsedReviews) || !parsedReviews.every(isValidReview)) {
      throw new TypeError("Saved review data is invalid.");
    }
    submittedReviews = parsedReviews;
  }
} catch (error) {
  console.error("Could not load saved product reviews.", error);
  reviewStatus.textContent = "Δεν ήταν δυνατή η φόρτωση των αποθηκευμένων κριτικών. Μπορείς να υποβάλεις νέα.";
}
renderReviews();

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(reviewForm);
  const name = String(formData.get("name") ?? "").trim();
  const comment = String(formData.get("comment") ?? "").trim();
  const rating = Number(formData.get("rating"));

  if (!name || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    reviewStatus.textContent = "Συμπλήρωσε όνομα, βαθμολογία και κριτική πριν την υποβολή.";
    return;
  }

  const review = { name, rating, comment, createdAt: new Date().toISOString() };
  submittedReviews.unshift(review);
  renderReviews();
  reviewForm.reset();

  try {
    window.localStorage.setItem(reviewStorageKey, JSON.stringify(submittedReviews));
    reviewStatus.textContent = "Η κριτική αποθηκεύτηκε σε αυτό το πρόγραμμα περιήγησης· δεν δημοσιεύεται online.";
  } catch (error) {
    console.error("Could not save product review.", error);
    reviewStatus.textContent = "Η κριτική εμφανίζεται εδώ, αλλά δεν αποθηκεύτηκε στη συσκευή.";
  }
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
