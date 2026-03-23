import { cart , deleteFromCart , modifyQuantity, clearCart } from '../data/cart.js';
import { products } from '../data/products.js';
import { deliveryOpt } from '../data/deliveryOptients.js';



function formatCurrency(cents){
  return (cents / 100).toFixed(2);
}

function getOrdersFromStorage(){
  return JSON.parse(localStorage.getItem('orders')) || [];
}

function saveOrdersToStorage(orders){
  localStorage.setItem('orders', JSON.stringify(orders));
}

function renderCheckout(){
let CartSummaryHTML = ''; // start empty
let counter = 0;
let itemsTotalCents = 0;
let shippingTotalCents = 0;
cart.forEach((item) => {
  const productId = item.productId;
  let matchingItem;

  products.forEach((product) => {
    if (product.id === productId) {
      matchingItem = product;
    }
  });
  if (!matchingItem) {
    return;
  }
  counter += item.quantity;
  itemsTotalCents += matchingItem.priceCents * item.quantity;

  let matchingDeliveryOption;
  deliveryOpt.forEach((option) => {
    if (option.id === item.deliveryOptionId) {
      matchingDeliveryOption = option;
    }
  });
  if (matchingDeliveryOption) {
    shippingTotalCents += matchingDeliveryOption.priceCent;
  }
  CartSummaryHTML += `
    <div class="cart-item-container">
      <div class="delivery-date">Delivery date: Tuesday, June 21</div>

      <div class="cart-item-details-grid">
        <img class="product-image" src="${matchingItem.image}">

        <div class="cart-item-details">
          <div class="product-name">${matchingItem.name}</div>
          <div class="product-price">$${(matchingItem.priceCents / 100).toFixed(2)}</div>
          <div class="product-quantity">
            <span>Quantity: <span class="quantity-label">${item.quantity}</span></span>
            <span class="update-quantity-link link-primary" data-product-id= "${matchingItem.id}">Update</span>
            <span class="delete-quantity-link link-primary" data-product-id= "${matchingItem.id}" >Delete</span>
          </div>
        </div>

        
      </div>
    </div>
  `;

  

});

function delivery(){
  let html = '';
  deliveryOpt.forEach((option)=>{
    const today = dayjs();
    const deliveryDate = today.add(option.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');
    const priceString = option.priceCent === 0
      ? 'FREE'
      : `$${(option.priceCent / 100).toFixed(2)} - `;
    html += `
      <div class="delivery-option">
        <input type="radio" class="delivery-option-input">
        <div>
          <div class="delivery-option-date">${dateString}</div>
          <div class="delivery-option-price">${priceString} Shipping</div>
        </div>
      </div>
    `;
  });
  return html;
}
document.querySelector('.order-summary').innerHTML = CartSummaryHTML;
document.querySelectorAll('.delete-quantity-link')
  .forEach((link)=>{
    link.addEventListener('click' , ()=> {
     const productId =  link.dataset.productId;
     deleteFromCart(productId)
     renderCheckout();
  });
  });

document.querySelectorAll('.update-quantity-link')
  .forEach((item)=>{
    item.addEventListener('click' , ()=>{
    item.outerHTML = `<input type="number" class="update-input" value="1" data-product-id="${item.dataset.productId}">
                                                            <button class = "Save-Btn" data-product-id="${item.dataset.productId}">Save</button>`
    
    })
  })
document.querySelector('.return-to-home-link').innerHTML = `${counter} items`

const totalBeforeTaxCents = itemsTotalCents + shippingTotalCents;
const taxCents = Math.round(totalBeforeTaxCents * 0.10);
const orderTotalCents = totalBeforeTaxCents + taxCents;

const itemsCountEl = document.querySelector('.js-items-count');
if (itemsCountEl) {
  itemsCountEl.innerHTML = counter;
}
const itemsTotalEl = document.querySelector('.js-items-total');
if (itemsTotalEl) {
  itemsTotalEl.innerHTML = `$${formatCurrency(itemsTotalCents)}`;
}
const shippingTotalEl = document.querySelector('.js-shipping-total');
if (shippingTotalEl) {
  shippingTotalEl.innerHTML = `$${formatCurrency(shippingTotalCents)}`;
}
const totalBeforeTaxEl = document.querySelector('.js-total-before-tax');
if (totalBeforeTaxEl) {
  totalBeforeTaxEl.innerHTML = `$${formatCurrency(totalBeforeTaxCents)}`;
}
const taxTotalEl = document.querySelector('.js-tax-total');
if (taxTotalEl) {
  taxTotalEl.innerHTML = `$${formatCurrency(taxCents)}`;
}
const orderTotalEl = document.querySelector('.js-order-total');
if (orderTotalEl) {
  orderTotalEl.innerHTML = `$${formatCurrency(orderTotalCents)}`;
}

const placeOrderBtn = document.querySelector('.place-order-button');
if (placeOrderBtn) {
  placeOrderBtn.onclick = () => {
    if (!cart || cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    const orders = getOrdersFromStorage();
    const orderId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const order = {
      id: orderId,
      orderTime: new Date().toISOString(),
      items: cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        deliveryOptionId: item.deliveryOptionId
      })),
      itemsTotalCents,
      shippingTotalCents,
      taxCents,
      orderTotalCents
    };

    orders.unshift(order);
    saveOrdersToStorage(orders);
    clearCart();
    window.location.href = 'orders.html';
  };
}
}
document.addEventListener('click' , (e)=>{
  if(e.target.classList.contains('Save-Btn')){
    const productId = e.target.dataset.productId;
    let newQty = Number(document.querySelector('.update-input').value);
    const parsedQty = Number(newQty);
    if (isNaN(parsedQty) || parsedQty < 1) {
      alert('Please enter a valid number greater than 0');
    } else {
      modifyQuantity(productId, parsedQty);
      renderCheckout();
    }
  }
})
renderCheckout();
