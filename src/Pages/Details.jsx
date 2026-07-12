import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Details.css";
import { useCart } from "./Cartcontext";

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  
  const [quantity, setQuantity] = useState(0);
  const { addToCart } = useCart();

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

const handleAdd = () => {
  setQuantity((q) => q + 1);
  addToCart(product, 1);
};

const handleRemove = () => {
  setQuantity((q) => Math.max(1, q - 1));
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

        {desc.dimensions &&
          (desc.dimensions.width_cm || desc.dimensions.height_cm || desc.dimensions.depth_cm) && (
            <div className="dimensions">
              <p>Dimensions:</p>
              {desc.dimensions.width_cm && `${desc.dimensions.width_cm} width `}
              {desc.dimensions.height_cm && `${desc.dimensions.height_cm} height `}
              {desc.dimensions.depth_cm && `${desc.dimensions.depth_cm} depth `}
              cm
            </div>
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
          <p className="stock">
            <span>Stock:</span> {product.stock}
          </p>
        </div>

      <div className="buttons-container">
  <button className="remove_btn" onClick={handleRemove}>-</button>
  <span>{quantity}</span>
  <button className="cart_btn" onClick={handleAdd}>+</button>
</div>
</div>
</div>
  );
}