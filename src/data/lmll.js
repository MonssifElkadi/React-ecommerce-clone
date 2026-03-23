function renderCheckout() {
  let html = '';
  cart.forEach((item) => {
    const product = products.find(p => p.id === item.productId);
    html += `
      <div class="cart-item-container">
        <div>${product.name}</div>
        <div>Quantity: <span>${item.quantity}</span></div>
        <span class="update-quantity-link link-primary" data-product-id="${product.id}">Update</span>
        <span class="delete-quantity-link link-primary" data-product-id="${product.id}">Delete</span>
      </div>
    `;
  });

  document.querySelector('.order-summary').innerHTML = html;

  document.querySelectorAll('.delete-quantity-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteFromCart(btn.dataset.productId);
      renderCheckout();
    });
  });

  document.querySelectorAll('.update-quantity-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.outerHTML = `
        <input type="number" class="update-input" value="1">
        <button class="save-btn" data-product-id="${btn.dataset.productId}">Save</button>
      `;
    });
  });
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('save-btn')) {
    const productId = e.target.dataset.productId;
    const newQty = e.target.previousElementSibling.value;
    modifyQuantity(productId, newQty);
    renderCheckout();
  }
});
