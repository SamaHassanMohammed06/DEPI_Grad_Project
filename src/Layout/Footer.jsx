import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <ul className={styles.col}>
          <h4>Company</h4>
          <li className={styles.colItem}><a href="#">About Us</a></li>
          <li className={styles.colItem}><a href="#">Terms Of Use</a></li>
          <li className={styles.colItem}><a href="#">Careers</a></li>
          <li className={styles.colItem}><a href="#">Our Team</a></li>
        </ul>
        <ul className={styles.col}>
          <h4>Important Links</h4>
          <li className={styles.colItem}><a href="#">Return Policy</a></li>
          <li className={styles.colItem}><a href="#">Privacy Policy</a></li>
          <li className={styles.colItem}><a href="#">Warranty Policy</a></li>
          <li className={styles.colItem}><a href="#">Sell With Us</a></li>
        </ul>
        <ul className={styles.col}>
          <h4>Need Help</h4>
          <li className={styles.colItem}><a href="#">Contact Us</a></li>
          <li className={styles.colItem}><a href="#">Help Center</a></li>
          <li className={styles.colItem}><a href="#">hello@Furnish.com</a></li>
          <li className={styles.colItem}><a href="#">Phone Support: 15829</a></li>
        </ul>
      </div>
      <div className={styles.copyRightSocialMedia}>
        <div className={styles.socialMedia}>
          <p>Follow Us</p>
          <ul className={styles.icons}>
            <li className={styles.icon}>
              <a href="#"><i className="fa-brands fa-facebook" /></a>
            </li>
            <li className={styles.icon}>
              <a href="#"><i className="fa-brands fa-instagram" /></a>
            </li>
            <li className={styles.icon}>
              <a href="#"><i className="fa-brands fa-x-twitter" /></a>
            </li>
          </ul>
        </div>
        <div className={styles.copyRight}>
          <p>© 2026 all rights reserved</p>
        </div>
      </div>
    </footer>
  )
}