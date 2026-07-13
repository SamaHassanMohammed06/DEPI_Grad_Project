import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "./Cartcontext"; 
import "./Details.css";

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // Extract cart management functions from your custom hook
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

  useEffect(() => {
    async function getProduct() {
      try {
        const res = await axios.get(
          "https://69a6f1f02cd1d055268f64a9.mockapi.io/product"
        );
        const selectedProduct = res.data.find(
          (item) => String(item.id) === String(id)
        );

        setProduct(selectedProduct);
      } catch (error) {
        console.log("Error fetching product:", error);
      }
    }
    getProduct();
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  const desc = product.description || {};

  // Find if this product is currently sitting inside the cart array
  const cartItem = cart.find((item) => String(item.id) === String(product.id));
  const currentQuantity = cartItem ? cartItem.quantity : 0;

  // Add item or increment its quantity inside the context
  const handleAddItem = () => {
    if (currentQuantity < product.stock) {
      addToCart(product, 1);
    } else {
      alert(`Sorry, only ${product.stock} items are available in stock.`);
    }
  };

  // Decrement item quantity or wipe it out cleanly if it hits 0
  const handleRemoveItem = () => {
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1);
    } else if (currentQuantity === 1) {
      removeFromCart(product.id);
    }
  };

  return (
    <div id="wrapper">
      <div className="img">
        <img src={product.image} alt={product.category} />
      </div>
      <div className="details">
        <div className="description-content">
          {desc.text?.map((info, index) => (
            <p className="desc-text" key={index}>
              {info}
            </p>
          ))}
        </div>

        {/* First Horizontal Rule */}
        <hr />

        {desc.dimensions &&
          (desc.dimensions.width_cm || desc.dimensions.height_cm || desc.dimensions.depth_cm) && (
            <>
              <div className="dimensions">
                <p>Dimensions:</p>
                {desc.dimensions.width_cm && `${desc.dimensions.width_cm} width `}
                {desc.dimensions.height_cm && desc.dimensions.width_cm && " x "}
                {desc.dimensions.height_cm && `${desc.dimensions.height_cm} height `}
                {desc.dimensions.depth_cm && (desc.dimensions.width_cm || desc.dimensions.height_cm) && " x "}
                {desc.dimensions.depth_cm && `${desc.dimensions.depth_cm} depth `}
                cm
              </div>
              {/* Second Horizontal Rule below dimensions */}
              <hr />
            </>
          )}

        <div className="price-stock">
          <div className="price-details">
            <p>Price:</p>
            {product.on_sale > 0 ? (
              <p>
                <del>{product.price}$</del>{" "}
                <span>{product.saled_price}$</span>{" "}
                <span>({product.on_sale}% OFF)</span>
              </p>
            ) : (
              <p>
                <span>{product.price}$</span>
              </p>
            )}
          </div>
        
          {/* Vertical Divider line between Price and Stock */}
          <div className="vertical-line"></div>

          <p className="stock">
            <span>Stock:</span> {product.stock}
          </p>
        </div>

        {/* Updated control deck containing only the functional +/- buttons */}
        <div className="buttons-container">
          <button 
            className="remove_btn" 
            onClick={handleRemoveItem}
            disabled={currentQuantity === 0}
            title="Decrease quantity / Remove"
          >
            -
          </button>
          
          <span className="details-qty-display">{currentQuantity}</span>
          
          <button 
            className="cart_btn" 
            onClick={handleAddItem}
            disabled={product.stock === 0}
            title="Add to cart / Increase quantity"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}