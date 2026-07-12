import { useCart } from "./Cartcontext";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } =
    useCart();

 if (cart.length === 0) {
  return (
    <div className="empty-cart">
      <i className="fa-solid fa-cart-shopping"></i>
      <h2>Your cart is empty</h2>
      <p>Looks like you haven't added any items yet.</p>
    </div>
  );
}

  return (
    <div id="cart-container">
      {cart.map((item) => {
        const shortDesc = item.description?.text?.[0] || "";

        return (
         <div className="cart-item">
  <img src={item.image} alt={item.name} />

   <div className="cart-item-info">
     <p className="cart-item-name">{item.name}</p> 
    {shortDesc && <p className="cart-item-desc">{shortDesc}</p>}
  </div> 

  <p className="cart-item-price">
    {item.saled_price || item.price}$
  </p>


            <div className="qty-selector">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
            </div>

            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        );
      })}

      <h3>Total: {cartTotal.toFixed(2)}$</h3>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}

export default Cart;