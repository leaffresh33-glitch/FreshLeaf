// Initialize cart and total
let cart = [];
let total = 0;

// Load cart from localStorage on page load
function initializeCart() {
  const savedCart = localStorage.getItem("cart");
  const savedTotal = localStorage.getItem("total");
  
  if (savedCart && savedTotal) {
    try {
      cart = JSON.parse(savedCart);
      total = parseFloat(savedTotal);
    } catch (e) {
      console.error("Error parsing localStorage data:", e);
      cart = [];
      total = 0;
    }
  }
  
  // Update UI with initial cart state
  document.getElementById("cart-count").textContent = cart.length;
  displayCart();
}

// Call initialization on page load
document.addEventListener("DOMContentLoaded", initializeCart);

// Add item to cart
function addToCart(product, price) {
  cart.push({ product, price });
  total += price;

  // Update localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);

  // Update cart count in UI
  document.getElementById("cart-count").textContent = cart.length;

  // Show toast notification
  showToast(product);
}

// Open cart modal
document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart-modal").style.display = "flex";
  displayCart();
});

// Close cart modal
document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-modal").style.display = "none";
});

// Clear cart
document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  total = 0;
  
  // Update localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);

  // Update UI
  document.getElementById("cart-count").textContent = cart.length;
  displayCart();
});

// Display cart items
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
    
    // Hover effects for remove button
    li.querySelector("button").addEventListener("mouseover", () => {
      li.querySelector("button").style.background = "#b71c1c";
    });
    li.querySelector("button").addEventListener("mouseout", () => {
      li.querySelector("button").style.background = "#d32f2f";
    });

    // Remove item from cart
    li.querySelector("button").addEventListener("click", () => {
      total -= item.price;
      cart.splice(index, 1);
      
      // Update localStorage
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("total", total);

      // Update UI
      document.getElementById("cart-count").textContent = cart.length;
      displayCart();
    });

    cartItems.appendChild(li);
  });

  // Update total in UI
  document.getElementById("cart-total").innerHTML = `
    <p><strong>Total: Rs ${total}</strong></p>
  `;
}

// Toast notification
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

  // Show toast
  setTimeout(() => {
    toast.style.bottom = "20px";
    toast.style.opacity = "1";
  }, 100);

  // Hide and remove toast
  setTimeout(() => {
    toast.style.bottom = "-60px";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}



