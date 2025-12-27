import { useRef } from "react";
import styles from "../styles/HeroStyles.module.css";
import BubbleBackground from "./BubbleBackground";
import ResumeButton from "./ResumeButton";
import Navbar from "./Navbar";

function Hero() {
  const heroRef = useRef<HTMLElement>(null!);

  return (
    <section ref={heroRef} className={styles.heroSection}>
      <BubbleBackground heroRef={heroRef} />
      <div className={styles.heroContent}>
        <div className={styles.navbar}>
          <Navbar />
        </div>
        <div className={styles.topContent}>
          <h1 className={styles.title}>Welcome to my portfolio ₊˚⊹</h1>
          <p className={styles.subtitle}>
            hi, i’m{" "}
            <span className={styles.italics}>diana</span>, a{" "}
            <span className={styles.italics}>ux designer</span> with a background in{" "}
            <span className={styles.italics}>computer science</span> & a love for designing{" "}
            <span className={styles.dim}>(˶ᵔ ᵕ ᵔ˶)⊹₊⟡⋆.</span>{" "}
            i'm a fan of turning complex ideas into intuitive, thoughtful interfaces{" "}
            <span className={styles.dim}>₊˚⊹</span>, where tiny details and big ideas come together{" "}
            <span className={styles.dim}>⋆˙⟡.</span>
          </p>
        </div>
        <div className={styles.centerContent}>
          <ResumeButton />
        </div>
        <div className={styles.bottomContent}>
          <div className={styles.divider} />
          <p className={styles.featuredWork}>
            FEATURED WORK ↓
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;