import React from "react";
// Sections
import EnvironmentSection from "./EnvironmentSection";
import FeaturesSection from "./FeaturesSection";
// Components
import Footer from "../../components/Footer";
import LandingHeader from "./LandingHeader";
import PhoneGraphic from "./PhoneGraphic";
// Styling
import styles from "./Landing.module.css";

const LandingPage = () => {
  return (
    <div className={styles.App}>
      <LandingHeader />
      <section className={styles.mainContainer}>
        <div className={styles.titleContainer}>
          <h1 className={styles.title}>Organize everything you're learning</h1>
          <p className={styles.subtitle}>
            Everything you want to learn from &mdash; books, videos, online
            courses, podcasts and more &mdash; in one place
          </p>
        </div>
        <div className={styles.phoneGraphicContainer}>
          <PhoneGraphic />
        </div>
      </section>
      <EnvironmentSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
