const products = [
  {
    name: "Personalisiertes BaZi Chart Poster",
    symbol: "命",
    description: "Vier-Säulen-Chart mit Wuxing Balance, Tagesmeister und ruhiger botanischer Gestaltung.",
    price: 39,
    tag: "Geburt & Selbstbild"
  },
  {
    name: "Personalisiertes Saju Poster",
    symbol: "柱",
    description: "Koreanische Saju Deutung als minimalistisches Fine-Art Poster mit Name und Geburtsdaten.",
    price: 39,
    tag: "Korean Astrology"
  },
  {
    name: "Saju Kompatibilitätsposter",
    symbol: "縁",
    description: "Für Paare, Familie und Freundschaft: zwei Saju Profile als Geschenkposter für besondere Tage.",
    price: 49,
    tag: "Hochzeit & Jahrestag"
  },
  {
    name: "BaZi Wuxing Kompatibilität",
    symbol: "五",
    description: "Elementdynamik zwischen zwei Menschen mit Holz, Feuer, Erde, Metall und Wasser.",
    price: 49,
    tag: "Liebe & Balance"
  },
  {
    name: "Feuerpferd Poster",
    symbol: "馬",
    description: "Kraftvolles Year-of-the-Fire-Horse Motiv in Vintage Decor mit klarer astrologischer Note.",
    price: 34,
    tag: "Statement Print"
  },
  {
    name: "TCM & Wuxing Praxisposter",
    symbol: "氣",
    description: "Lehrposter für Praxis, Wellness und Studio: Elemente, Jahreszeiten, Organe und Zyklen.",
    price: 59,
    tag: "Praxis & Unterricht"
  }
];

const productGrid = document.querySelector("#productGrid");
const cartCount = document.querySelector("#cartCount");
const cartButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector("#cartPanel");
const closeCart = document.querySelector("#closeCart");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const previewButton = document.querySelector("#previewButton");
const formNote = document.querySelector("#formNote");
const header = document.querySelector(".site-header");
const cart = [];

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product, index) => `
        <article class="product-card reveal">
          <div class="product-art" aria-hidden="true"><span>${product.symbol}</span></div>
          <p class="tag">${product.tag}</p>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="price">ab ${product.price} EUR</span>
            <button class="button add-button" type="button" data-index="${index}">In Bag</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = "";
    cartTotal.textContent = "Noch keine Poster ausgewählt.";
    return;
  }

  const total = cart.reduce((sum, product) => sum + product.price, 0);
  cartItems.innerHTML = cart.map((product) => `<li>${product.name} · ab ${product.price} EUR</li>`).join("");
  cartTotal.textContent = `Zwischensumme ab ${total} EUR, Personalisierung nach Anfrage.`;
}

function addToCart(index) {
  cart.push(products[index]);
  renderCart();
  cartPanel.classList.add("is-open");
}

function observeReveals() {
  document.querySelectorAll(".hero-copy.reveal").forEach((element) => element.classList.add("is-visible"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document
    .querySelectorAll(".reveal:not(.hero-copy)")
    .forEach((element) => observer.observe(element));
}

renderProducts();
renderCart();
observeReveals();

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  addToCart(Number(button.dataset.index));
});

cartButton.addEventListener("click", () => {
  cartPanel.classList.toggle("is-open");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("is-open");
});

previewButton.addEventListener("click", () => {
  formNote.textContent = "Vorgemerkt. Deine Anfrage kann jetzt per E-Mail mit Geburtsdaten und Wunschformat ergänzt werden.";
});

function openLinkedLegalPanel() {
  const target = document.querySelector(window.location.hash);
  if (!target || target.tagName.toLowerCase() !== "details") return;

  document.querySelectorAll(".legal-list details").forEach((details) => {
    details.open = details === target;
  });
}

document.querySelectorAll(".legal-list details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open) return;
    document.querySelectorAll(".legal-list details").forEach((otherDetails) => {
      if (otherDetails !== details) otherDetails.open = false;
    });
  });
});

window.addEventListener("hashchange", openLinkedLegalPanel);
window.addEventListener("load", openLinkedLegalPanel);
requestAnimationFrame(openLinkedLegalPanel);

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
});
