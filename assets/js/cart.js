// Get cart icon container
const cartIcon = document.querySelector('.bi-cart');

// Function to update cart count badge
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Check if badge exists
  let badge = cartIcon.parentElement.querySelector('.cart-count');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'cart-count position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger';
    cartIcon.parentElement.style.position = 'relative';
    cartIcon.parentElement.appendChild(badge);
  }

  badge.textContent = totalItems;
  if (totalItems === 0) badge.style.display = 'none';
  else badge.style.display = 'inline-block';
}

// Run once on page load
updateCartCount();

// Add-to-cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault(); // prevent link navigation

    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);
    const image = button.dataset.image;
    const desc = button.dataset.desc || "";

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, desc, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    // Update counter instead of showing alert
    updateCartCount();
  });
});
