import React from "react";
import styles from "../../components/Navbar/Navbar.module.css";

const LandingHeader = () => (
  <header className={`navbar ${styles.nav} ${styles.landingNav}`}>
    <span className={`${styles.logo} ${styles.landingLogo}`}>newt</span>
  </header>
);

export default LandingHeader;
