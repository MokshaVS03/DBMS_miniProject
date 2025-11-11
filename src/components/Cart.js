import React, { useState } from 'react';

function Cart() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  const handleCheckout = () => {
    localStorage.removeItem('cart');
    setCart([]);
    alert('Checkout successful!');
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price}
            </li>
          ))}
        </ul>
      )}
      {cart.length > 0 && <button onClick={handleCheckout}>Checkout</button>}
    </div>
  );
}

export default Cart;
