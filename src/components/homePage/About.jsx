import React from "react";
import { Link } from "react-router-dom";
import styles from "./about.module.css";
import aboutImage from "../../assets/images/image.png";

const About = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.aboutContent}>
        <div className={styles.imageContainer}>
          <img src={aboutImage} alt="About Me" className={styles.image} />
        </div>
        <div className={styles.textContainer}>
          <div className={styles.topPart}>
            <hr className={styles.topLine} />
            <h2>About Me</h2>
            <p>
              I'm a Backend Software Engineer at Critical Techworks, based in
              Braga, building backend services for a BMW customer financing
              platform used in several countries.
            </p>
            <p>
              I work mainly with Java (Quarkus and Spring Boot), Kafka and AWS,
              and I use AI tools every day to automate repetitive work and
              deliver faster. I joined as an intern in 2025 and have been a
              Software Engineer since 2026.
            </p>
            <p>
              I'm also finishing my Master's in Engineering and Management of
              Information Systems at the University of Minho (expected March
              2027).
            </p>
          </div>
          <div className={styles.bottomPart}>
            <Link to="/projects" className={styles.button}>
              GO TO PROJECTS
            </Link>
            <hr className={styles.bottomLine} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
