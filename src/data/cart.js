export let cart = JSON.parse(localStorage.getItem('cart'));
if(!cart || cart.length === 0){
cart = [
  {productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  quantity : 1,
  deliveryOptionId : '2'
},{
  productId : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity : 1,
  deliveryOptionId : '2'
}
];}

function SaveToStorage(){
  localStorage.setItem('cart' , JSON.stringify(cart))
}

export function clearCart() {
  cart = [];
  SaveToStorage();
}

export function addItemToCart(productId, productQuantity) {
  let matchingItem;
  cart.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += Number(productQuantity);
  } else {
    cart.push({
      productId: productId,
      quantity: Number(productQuantity),
      deliveryOptionId : '2'
    });
  }
  SaveToStorage();
}

export function deleteFromCart(productid){
  cart.forEach((item , index)=>{
    if(productid === item.productId){
      cart.splice(index , 1)
    }
  })
  SaveToStorage()
}
export function modifyQuantity(productId, quantityUpd) {
  cart.forEach((item) => {
    if (productId === item.productId) {
      item.quantity = Number(quantityUpd);
    }
  });
  SaveToStorage();
}
