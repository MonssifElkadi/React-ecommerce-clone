import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Persist orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addItemToCart = (productId, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.productId === productId);

      if (existingItem) {
        return prevCart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + Number(quantity) }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            productId,
            quantity: Number(quantity),
            deliveryOptionId: '2', // Default to 4-day shipping
          },
        ];
      }
    });
  };

  const deleteFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.productId !== productId));
  };

  const modifyQuantity = (productId, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Number(newQuantity) }
          : item
      )
    );
  };

  const updateDeliveryOption = (productId, deliveryOptionId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.productId === productId
          ? { ...item, deliveryOptionId }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (totals) => {
    const order = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      orderTime: new Date().toISOString(),
      items: cart,
      itemsTotalCents: totals.itemsTotalCents,
      shippingTotalCents: totals.shippingTotalCents,
      taxCents: totals.taxCents,
      orderTotalCents: totals.orderTotalCents,
    };

    setOrders((prevOrders) => [order, ...prevOrders]);
    clearCart();
  };

  const value = {
    cart,
    orders,
    addItemToCart,
    deleteFromCart,
    modifyQuantity,
    updateDeliveryOption,
    clearCart,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
