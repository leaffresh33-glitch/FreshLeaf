let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;

  document.getElementById("cart-count").textContent = cart.length;

  // Optional: stylish toast notification
  showToast(product);
}

document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart-modal").style.display = "flex";
  displayCart();
});

document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-modal").style.display = "none";
});

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  total = 0;
  document.getElementById("cart-count").textContent = 0;
  displayCart();
});

function displayCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.padding = "10px";
    li.style.borderBottom = "1px solid #ddd";
    li.style.borderRadius = "8px";
    li.style.marginBottom = "8px";
    li.innerHTML = `
      <span>${item.product} - Rs ${item.price}</span>
      <button style="background:#d32f2f; color:white; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; transition:0.3s;">Remove</button>
    `;
    li.querySelector("button").addEventListener("mouseover", () => {
      li.querySelector("button").style.background = "#b71c1c";
    });
    li.querySelector("button").addEventListener("mouseout", () => {
      li.querySelector("button").style.background = "#d32f2f";
    });

    li.querySelector("button").addEventListener("click", () => {
      total -= item.price;
      cart.splice(index, 1);
      document.getElementById("cart-count").textContent = cart.length;
      displayCart();
    });

    cartItems.appendChild(li);
  });

  document.getElementById("cart-total").innerHTML = `
    <p><strong>Total: Rs ${total}</strong></p>
  `;
}

// Optional toast notification
function showToast(product) {
  let toast = document.createElement("div");
  toast.innerHTML = `✅ <b>${product}</b> added to cart!`;
  toast.style.position = "fixed";
  toast.style.bottom = "-60px";
  toast.style.right = "20px";
  toast.style.background = "#2e7d32";
  toast.style.color = "white";
  toast.style.padding = "12px 18px";
  toast.style.borderRadius = "10px";
  toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  toast.style.fontFamily = "Arial, sans-serif";
  toast.style.fontSize = "14px";
  toast.style.zIndex = "1000";
  toast.style.opacity = "0";
  toast.style.transition = "all 0.5s ease";
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.bottom = "20px";
    toast.style.opacity = "1";
  }, 100);

  setTimeout(() => {
    toast.style.bottom = "-60px";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
  
localStorage.setItem("cart", JSON.stringify([
  {product: "Face Cream", price: 500},
  {product: "Serum", price: 750}
]));
localStorage.setItem("total", 1250);
}

