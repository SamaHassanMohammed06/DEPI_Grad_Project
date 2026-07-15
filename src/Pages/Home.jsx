import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { SearchContext } from "../Context/SearchContext";


export default function Home() {
   const { search } = useContext(SearchContext);
   const [allProducts, setAllProducts] = useState([]);

   const [newItems, setNewItems] = useState([]);
   const [livingItems, setLivingItems] = useState([]);
   const [bedroomItems, setBedroomItems] = useState([]);
   const [kitchenItems, setKitchenItems] = useState([]);
   const [officeItems, setOfficeItems] = useState([]);
   const [loading, setLoading] = useState(true);
   const navigate = useNavigate();


   useEffect(() => {
      const fetchHomeProducts = async () => {
         try {
            const response = await axios.get(
               "https://69a6f1f02cd1d055268f64a9.mockapi.io/product"
            );
            const fetchedProducts = response.data;
            setAllProducts(fetchedProducts);
            const getRandomProducts = (productsList, limit = 4) => {
               return [...productsList]
                  .sort(() => 0.5 - Math.random())
                  .slice(0, limit);
            };

            setNewItems(getRandomProducts(fetchedProducts));

            const livingData = fetchedProducts.filter(p => p.category?.toLowerCase().includes("living"));
            const bedroomData = fetchedProducts.filter(p => p.category?.toLowerCase().includes("bedroom"));
            const kitchenData = fetchedProducts.filter(p => p.category?.toLowerCase().includes("kitchen"));
            const officeData = fetchedProducts.filter(p => p.category?.toLowerCase().includes("office"));

            setLivingItems(getRandomProducts(livingData));
            setBedroomItems(getRandomProducts(bedroomData));
            setKitchenItems(getRandomProducts(kitchenData));
            setOfficeItems(getRandomProducts(officeData));

            setLoading(false);
         } catch (error) {
            console.error("Error fetching home products:", error);
            setLoading(false);
         }
      };

      fetchHomeProducts();
   }, []);


   const renderProductCards = (productsList, categoryKeyword = null) => {
      if (loading) return <p className="loading-text">Loading products...</p>;

      let sourceList = productsList;

      if (search) {
         sourceList = categoryKeyword
            ? allProducts.filter(p => p.category?.toLowerCase().includes(categoryKeyword))
            : allProducts;
      }

      const filtered = search
         ? sourceList.filter((product) =>
            product.sub_category
               ?.toLowerCase()
               .includes(search.toLowerCase())
         )
         : sourceList;

      if (filtered.length === 0) return <p className="error-text">No products found</p>;

      return filtered.map((product) => (
         <div className="contain-box" key={product.id}>
            <img className="prod-img" src={product.image} alt={product.sub_category} />

            {product.on_sale > 0 ? (
               <p className="price-tag">
                  <del>{product.price}$</del>
                  <span className="sale-price"> {product.saled_price}$</span>
                  <span className="sale-percentage"> ({product.on_sale}% OFF)</span>
               </p>
            ) : (
               <p className="price-tag">{product.price}$</p>
            )}

            <Link to={`/details/${product.id}`} className="details-link">
               <button className="details-btn">Details</button>
            </Link>
         </div>
      ));
   };

   return (
      <div className="home-part">

         {/* Promotional / Sale Section */}
         <div className="sale-part">
            <img src="src/assets/images/sale1.gif" alt="Promo Sale 1" />
         </div>
         <h1>THE MORE YOU BUY, THE MORE YOU SAVE</h1>

         {/* Savings Tier Section */}
         <div className="saving">
            <img src="src/assets/images/save5.jpg" alt="Save 5 Percent" />
            <img src="src/assets/images/save8.jpg" alt="Save 8 Percent" />
            <img src="src/assets/images/save15.jpg" alt="Save 15 Percent" />
            <img src="src/assets/images/save25.jpg" alt="Save 25 Percent" />
         </div>

         {/* Mega Deals Section */}
         <div className="mega-deals">
            <img src="src/assets/images/mega-deals.gif" alt="Mega Deals Banner" />
         </div>

         {/* New Items Grid */}
         <div className="new-items">
            <h2>Shop With New Items</h2>
            <div className="flex-part">
               {renderProductCards(newItems)}
            </div>
         </div>

         {/* Shop By Room Section - Updated with dynamic Links */}
         <div className="rooms">
            <h1>SHOP BY ROOM</h1>
            <div className="rooms-container">
               <Link to="/categories/living room" className="living-room">
                  <img src="src/assets/images/LIVING.jpg" alt="Living Room Category" />
               </Link>
               <Link to="/categories/bedroom" className="bed-room">
                  <img src="src/assets/images/BedRoom.jpg" alt="Bedroom Category" />
               </Link>
               <Link to="/categories/kitchen" className="kit">
                  <img src="src/assets/images/KITCHEN (3).png" alt="Kitchen Category" />
               </Link>
               <Link to="/categories/office" className="office-room">
                  <img src="src/assets/images/OFFICE.jpg" alt="Office Category" />
               </Link>
            </div>
         </div>

         {/* L-Shape Section (Living Room) */}
         <div className="l-shap">
            <h2>Your Comfort Lies in your living room</h2>
            <div className="flex-part">
               {renderProductCards(livingItems, "living")}
            </div>
         </div>

         {/* Beds Section (Bedroom) */}
         <div className="bed-await">
            <h2>Your Perfect Bedroom Awaits</h2>
            <div className="flex-part">
               {renderProductCards(bedroomItems, "bedroom")}
            </div>
         </div>

         {/* Kitchen Section */}
         <div className="own-kingdom">
            <h2>Your Kitchen...Your Own Kingdom</h2>
            <div className="flex-part">
               {renderProductCards(kitchenItems, "kitchen")}
            </div>
         </div>

         {/* Office / Work Section */}
         <div className="elegance">
            <h2>Work With Elegance</h2>
            <div className="flex-part">
               {renderProductCards(officeItems, "office")}
            </div>
         </div>

      </div>
   );
}