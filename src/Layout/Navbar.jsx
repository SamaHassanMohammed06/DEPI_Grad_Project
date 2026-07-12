import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../Pages/Cartcontext";
import styles from "./Navbar.module.css";
import livingRoom from "../assets/images/livingRoom.png"
import bedroom from "../assets/images/bedroom.webp"
import kitchen from "../assets/images/kitchen.png"
import office from "../assets/images/office.png"
import lifestyle from "../assets/images/life style (1).png"
import sofa from "../assets/images/sofa.webp"
import chairs from "../assets/images/chairs.webp"
import tvUnit from "../assets/images/tvUnit.jpg"
import dining from "../assets/images/diningTable.jpg"
import tables from "../assets/images/tables.jpg"
import livingRoomSet from "../assets/images/livingRoomSet.avif"
import bed from "../assets/images/bed.jpg"
import closet from "../assets/images/closet.jpg"
import dresser from "../assets/images/dresser.jpg"
import drawer from "../assets/images/drawer.jpg"
import kidBedRoom from "../assets/images/kidsBedroom.jpg"
import bedRoomSet from "../assets/images/bedRoomSet.jpg"
import kitchenStorage from "../assets/images/kitchenStorage.jpg"
import kitchenTools from "../assets/images/kitchenTools.jpg"
import fullKitchen from "../assets/images/fullKitchen.jpg"
import desks from "../assets/images/desk.jpg"
import officeChair from "../assets/images/chair.avif"
import storage from "../assets/images/officeStorage.jpg"
import library from "../assets/images/officeLibrary2.jpg"
import outdoor from "../assets/images/outdoor.jpg"
import mirror from "../assets/images/mirror.jpg"
import rugs from "../assets/images/rugs.jpg"
import curtains from "../assets/images/curtains.jpg"
import pillows from "../assets/images/pillows.jpg"
import lighting from "../assets/images/lighting.jpg"
import bathroom from "../assets/images/bathroom.jpg"

export default function Navbar() {


const [isSearchOpen, setIsSearchOpen] = useState(false)
const { cartCount } = useCart(); 
  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.container}>
         
          <div className={styles.logo}>
            <NavLink to="/">
              <svg
                className={styles.yourSizeClass}
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10 18C10 15.7909 11.7909 14 14 14H34C36.2091 14 38 15.7909 38 18V28H10V18Z" fill="#8B5A3C" stroke="#6B4423" strokeWidth={2} />
                <path d="M8 22C8 20.8954 8.89543 20 10 20V28C8.89543 28 8 27.1046 8 26V22Z" fill="#8B5A3C" stroke="#6B4423" strokeWidth={2} />
                <path d="M40 22C40 20.8954 39.1046 20 38 20V28C39.1046 28 40 27.1046 40 26V22Z" fill="#8B5A3C" stroke="#6B4423" strokeWidth={2} />
                <rect x={12} y={28} width={4} height={12} rx={1} fill="#6B4423" />
                <rect x={32} y={28} width={4} height={12} rx={1} fill="#6B4423" />
                <path d="M10 28H38V30C38 31.1046 37.1046 32 36 32H12C10.8954 32 10 31.1046 10 30V28Z" fill="#A0694B" />
              </svg>
              <p className={styles.title}>
                Furnish<span>Modern Living</span>
              </p>
            </NavLink>
          </div>
          <div className={`${styles.search} ${isSearchOpen ? styles.searchActive : ''}`}>
            <form className={styles.searchBar}>
              <i className="fa-solid fa-magnifying-glass" />
              <input type="search" name="search" placeholder="What are you looking for ?" />
            </form>
          </div>
          <ul className={styles.navItems}>
            <li className={styles.navLink}>
              <i onClick={() => setIsSearchOpen(!isSearchOpen)} className={`fa-solid fa-magnifying-glass ${styles.searchIcon}`} />
            </li>
            <li className={styles.navLink}>
              <NavLink to="/account">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx={12} cy={7} r={4} />
                </svg>
                <p className={styles.link}>My Account</p>
              </NavLink>
            </li>
            <li className={styles.navLink}>
              <NavLink to="/wishlist">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </NavLink>
            </li>
            <li className={styles.navLink}>
        <NavLink to="/cart">
       <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={8} cy={21} r={1} />
      <circle cx={19} cy={21} r={1} />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
    {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
    <p className={styles.link}>Cart</p>
  </NavLink>
</li>
          </ul>
        </div>

        {/* mega menu */}
        <div className={styles.megaMenu}>
          <ul className={styles.menuItems}>
            <li className={styles.menuItem}>
              <NavLink to="/categories/living" className={styles.text}>
                <div className={styles.imgContainer}>
                  <img src={livingRoom} alt="living Room" />
                </div>
                Living Room
              </NavLink>
              
            </li>
            <li className={styles.menuItem}>
              <NavLink to="/categories/bedroom" className={styles.text}>
                <div className={styles.imgContainer}>
                  <img src={bedroom} alt="bed Room" />
                </div>
                Bed Room
              </NavLink>
              
            </li>
            <li className={styles.menuItem}>
              <NavLink to="/categories/kitchen" className={styles.text}>
                <div className={styles.imgContainer}>
                  <img src={kitchen} alt="Kitchen" />
                </div>
                Kitchen
              </NavLink>
             
            </li>
            <li className={styles.menuItem}>
              <NavLink to="/categories/office" className={styles.text}>
                <div className={styles.imgContainer}>
                  <img src={office} alt="Office" />
                </div>
                Office
              </NavLink>
             
            </li>
            <li className={styles.menuItem}>
              <NavLink to="/categories/lifestyle" className={styles.text}>
                <div className={styles.imgContainer}>
                  <img src={lifestyle} alt="life style" />
                </div>
                Life Style
              </NavLink>
              
            </li>
          </ul>
        </div>
      </nav>

    
      
    </>
  );
}