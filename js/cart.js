let cart = [];

function money(value) {
  return "\u20B9" + value.toLocaleString("en-IN");
}

function addToCart(id) {
  const item = cart.find(function (p) {
    return p.id === id;
  });
  if (item) {
    item.qty++;
  } else {
    const product = products.find(function (p) {
      return p.id === id;
    });
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }
  renderCart();
  showToast("Added to cart");
}

function changeQty(id, change) {
  const item = cart.find(function (p) {
    return p.id === id;
  });
  if (!item) return;
  item.qty += change;
  if (item.qty < 1) {
    removeFromCart(id);
    return;
  }
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (p) {
    return p.id !== id;
  });
  renderCart();
  showToast("Removed from cart");
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const count = document.getElementById("cartCount");
  const total = document.getElementById("cartTotal");

  const items = cart.reduce(function (sum, p) {
    return sum + p.qty;
  }, 0);
  count.textContent = items;

  if (cart.length === 0) {
    body.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    total.textContent = money(0);
    return;
  }

  body.innerHTML = cart.map(function (p) {
    return '<div class="cart-item">' +
      '<img src="' + p.image + '" alt="' + p.name + '">' +
      '<div class="cart-info">' +
        '<h4>' + p.name + '</h4>' +
        '<p class="price">' + money(p.price) + '</p>' +
        '<div class="qty">' +
          '<button onclick="changeQty(' + p.id + ', -1)">&minus;</button>' +
          '<span>' + p.qty + '</span>' +
          '<button onclick="changeQty(' + p.id + ', 1)">+</button>' +
        '</div>' +
      '</div>' +
      '<button class="remove" onclick="removeFromCart(' + p.id + ')">Remove</button>' +
    '</div>';
  }).join("");

  const sum = cart.reduce(function (sum, p) {
    return sum + p.price * p.qty;
  }, 0);
  total.textContent = money(sum);
}
