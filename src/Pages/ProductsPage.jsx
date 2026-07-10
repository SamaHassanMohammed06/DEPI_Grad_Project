import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  const selectedCategory = searchParams.get("cat");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          "https://69a6f1f02cd1d055268f64a9.mockapi.io/product"
        );

        if (selectedCategory) {
          const filteredProducts = response.data.filter(
            (product) => product.category === selectedCategory
          );
          setProducts(filteredProducts);
        } else {
          setProducts(response.data);
        }

      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, [selectedCategory]);

  return (
    <div id="container-prod">
      {products && products.length > 0 ? (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              className="prod-img"
              src={product.image}
              alt={product.name}
            />

            {product.on_sale > 0 ? (
              <p>
                <del>{product.price}$</del>
                <span>{product.saled_price}$</span>
                <span> ({product.on_sale}% OFF)</span>
              </p>
            ) : (
              <p>{product.price}$</p>
            )}
            <Link to={`/details/${product.id}`}>
              <button className="details-btn">Details</button>
            </Link>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default ProductsPage;