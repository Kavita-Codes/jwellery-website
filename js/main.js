const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");
const noResult = document.getElementById("noResult");
const cartPanel = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const productModal = document.getElementById("productModal");

function discountOf(product) {
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function showToast(text) {
  const area = document.getElementById("toastArea");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = text;
  area.appendChild(toast);
  setTimeout(function () {
    toast.classList.add("out");
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 1800);
}

function renderProducts(list) {
  if (list.length === 0) {
    grid.innerHTML = "";
    noResult.style.display = "block";
    return;
  }

  noResult.style.display = "none";
  grid.innerHTML = list.map(function (p) {
    return '<article class="card">' +
      '<div class="card-img" onclick="openProduct(' + p.id + ')">' +
        '<img src="' + p.image + '" alt="' + p.name + '">' +
        '<span class="badge">' + discountOf(p) + '% off</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-cat">' + p.category + '</p>' +
        '<h3 class="card-name" onclick="openProduct(' + p.id + ')">' + p.name + '</h3>' +
        '<div class="card-price">' +
          '<strong>' + money(p.price) + '</strong>' +
          '<s>' + money(p.oldPrice) + '</s>' +
        '</div>' +
        '<button class="btn btn-dark" onclick="addToCart(' + p.id + ')">Add to Cart</button>' +
      '</div>' +
    '</article>';
  }).join("");
}

function applyFilters() {
  const text = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const range = priceFilter.value;
  const sort = sortFilter.value;

  const list = products.filter(function (p) {
    const matchText = p.name.toLowerCase().includes(text) ||
      p.category.toLowerCase().includes(text);
    const matchCategory = category === "all" || p.category === category;

    let matchPrice = true;
    if (range !== "all") {
      const parts = range.split("-");
      matchPrice = p.price >= Number(parts[0]) && p.price <= Number(parts[1]);
    }

    return matchText && matchCategory && matchPrice;
  });

  if (sort === "low") {
    list.sort(function (a, b) {
      return a.price - b.price;
    });
  }
  if (sort === "high") {
    list.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  renderProducts(list);
}

function openProduct(id) {
  const p = products.find(function (item) {
    return item.id === id;
  });

  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalCat").textContent = p.category;
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalPrice").textContent = money(p.price);
  document.getElementById("modalOld").textContent = money(p.oldPrice);
  document.getElementById("modalOff").textContent = discountOf(p) + "% off";
  document.getElementById("modalDesc").textContent = p.desc;

  document.getElementById("modalAdd").onclick = function () {
    addToCart(p.id);
  };
  document.getElementById("modalBuy").onclick = function () {
    addToCart(p.id);
    closeProduct();
    openCart();
  };

  productModal.classList.add("show");
}

function closeProduct() {
  productModal.classList.remove("show");
}

function openCart() {
  cartPanel.classList.add("show");
  overlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("show");
  overlay.classList.remove("show");
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

document.getElementById("searchToggle").addEventListener("click", function () {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  searchInput.focus();
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("modalClose").addEventListener("click", closeProduct);

productModal.addEventListener("click", function (e) {
  if (e.target === productModal) {
    closeProduct();
  }
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  cart = [];
  renderCart();
  closeCart();
  showToast("Order placed successfully");
});

document.querySelectorAll(".cat").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".cat").forEach(function (item) {
      item.classList.remove("active");
    });
    btn.classList.add("active");
    categoryFilter.value = btn.dataset.category;
    applyFilters();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("menuBtn").addEventListener("click", function () {
  document.getElementById("nav").classList.toggle("show");
});

document.querySelectorAll(".nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    document.getElementById("nav").classList.remove("show");
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  this.reset();
  document.getElementById("formNote").textContent = "Thanks! We will get back to you soon.";
});

if (localStorage.getItem("zarvika-theme") === "dark") {
  document.body.classList.add("dark");
}

document.getElementById("themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("zarvika-theme", dark ? "dark" : "light");
});

renderProducts(products);
renderCart();
