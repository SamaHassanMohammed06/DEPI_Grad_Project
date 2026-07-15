import { useCart } from "../Context/Cartcontext";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <i className="fa-solid fa-cart-shopping"></i>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any items yet.</p>
        <Link to="/" className="shop-now-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div id="cart-container">
      <div className="clear-btn-header">
        <h2>Shopping Cart</h2>
        <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
      </div>
      <div className="cart-items-wrapper">
        {cart.map((item) => {
          // التعامل المرن مع الوصف سواء كان String أو Object قادم من الـ API
          const shortDesc = typeof item.description === 'string'
            ? item.description
            : item.description?.text?.[0] || "";

          return (
            // إضافة الـ key هنا مهم جداً للـ React Performance
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                {shortDesc && <p className="cart-item-desc">{shortDesc}</p>}
              </div>

              <p className="cart-item-price">
                {(item.saled_price || item.price)}$
              </p>

              <div className="qty-selector">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>

              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <h3>Total: {cartTotal.toFixed(2)}$</h3>
        <Link to="/checkout">
          <button className="checkout-btn">CheckOut</button>
        </Link>      </div>
    </div>
  );
}

export default Cart;