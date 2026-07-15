import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import "./ProductsPage.css";
import { SearchContext } from "../Context/SearchContext";


export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const { categoryName } = useParams();
  const { search } = useContext(SearchContext);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          "https://69a6f1f02cd1d055268f64a9.mockapi.io/product"
        );
        console.log(response.data);
        if (categoryName) {
          const filteredProducts = response.data.filter(

            (product) => product.category.toLowerCase() === categoryName.toLowerCase()
          );
          setProducts(filteredProducts);
        }
        else {
          setProducts(response.data);
        }
      }
      catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, [categoryName]);

  // const filteredProducts = products.filter((product) =>
  //   product.sub_category
  //     .toLowerCase()
  //     .includes(search.toLowerCase())
  // );

  return (
    <div id="container-prod">
      {products.length > 0 ? (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              className="prod-img"
              src={product.image}
            />

            <div className="price-container">
              {product.on_sale > 0 ? (
                <div className="price-txt">
                  <del>{product.price}$</del>
                  <span>{product.saled_price}$</span>
                  <br />
                  <span id="off">({product.on_sale}% OFF)</span>
                </div>
              ) : (
                <div className="price-txt">
                  <p>{product.price}$</p>
                  <span style={{ visibility: "hidden" }}>.</span>
                </div>
              )}
            </div>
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
