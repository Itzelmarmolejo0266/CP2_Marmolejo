import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Offers from "./components/Offers";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="products">
        <h2>Nuestros Productos</h2>

        <div className="cards-container">
          <ProductCard
            nombre="Conjunto Deportivo"
            precio="30"
            imagen="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
          />

          <ProductCard 
            nombre="Zapatos Deportivo"
            precio="40"
            imagen="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" 
/>
         

          <ProductCard
            nombre="Camiseta running sencilla"
            precio="15"
            imagen="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
          />
        </div>
      </section>

      <Offers />

      <Footer />
    </>
  );
}

export default App;