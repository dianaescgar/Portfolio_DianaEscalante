import styles from "../styles/HomeStyles.module.css";
import VerticalStrip from "../components/VerticalStrip";
import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <VerticalStrip />

      <Hero />

      <section style={{ minHeight: "100vh", padding: "4rem" }}>
        <h2>Contenido principal</h2>
        <p>
          Aquí ya no hay burbujas.
          Esto es scroll normal.
        </p>
      </section>

      <section style={{ minHeight: "100vh", padding: "4rem" }}>
        <h2>Más contenido</h2>
      </section>
    </>
  );
}

export default Home;