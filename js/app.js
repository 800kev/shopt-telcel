/* ============================================
    PRODUCTOS
============================================ */
const products = [
  {
    id: 1,
    name: "Protector Personalizado",
    price: 299,
    img: "assets/personalizado.jpg",
    category: "personalizados",
  },
  {
    id: 2,
    name: "Protector Premium Metálico",
    price: 349,
    img: "assets/premium.jpg",
    category: "premium",
  },
  {
    id: 3,
    name: "Protector Antigolpes",
    price: 259,
    img: "assets/antigolpes.jpg",
    category: "antigolpes",
  },
  {
    id: 4,
    name: "Protector Translúcido",
    price: 199,
    img: "assets/translucido.jpg",
    category: "premium",
  },
  {
    id: 5,
    name: "Protector Ultraligero",
    price: 229,
    img: "assets/ligero.jpg",
    category: "antigolpes",
  }
];

/* ============================================
    MOSTRAR PRODUCTOS EN shop.html
============================================ */
function renderProducts() {
  const container = document.getElementById("productList");
  if (!container) return;

  // Filtrado por categoría desde index.html
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");

  let filtered = products;
  if (category) {
    filtered = products.filter(p => p.category === category);
  }

  container.innerHTML = "";

  filtered.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <p class="price">$${prod.price} MXN</p>
      <button class="btn-primary" onclick="addToCart(${prod.id})">Agregar al Carrito</button>
    `;

    container.appendChild(card);
  });
}

/* ============================================
    CARRITO (localStorage)
============================================ */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  let cart = getCart();

  const item = cart.find(p => p.id === id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart(cart);
  alert("Producto agregado al carrito 🛒");
}

/* ============================================
    MOSTRAR CARRITO EN cart.html
============================================ */
function renderCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  const cart = getCart();
  container.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    const subtotal = product.price * item.quantity;
    total += subtotal;

    const row = document.createElement("div");
    row.classList.add("cart-item");

    row.innerHTML = `
      <img src="${product.img}">
      <span>${product.name}</span>
      <span>$${subtotal} MXN</span>
      <button class="remove-btn" onclick="removeFromCart(${product.id})">X</button>
    `;

    container.appendChild(row);
  });

  document.getElementById("cartTotal").textContent = `$${total} MXN`;

  document.getElementById("payButton").onclick = function() {
    alert("Aquí va la integración real de PayPal 😎");
  };
}

/* ============================================
    ELIMINAR DEL CARRITO
============================================ */
function removeFromCart(id) {
  let cart = getCart();

  const updated = cart.filter(item => item.id !== id);

  saveCart(updated);
  renderCart();
}

/* ============================================
    INICIALIZACIÓN
============================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});
