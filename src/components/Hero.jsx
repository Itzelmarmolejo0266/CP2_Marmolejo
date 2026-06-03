import { useState } from "react";

function Hero() {
  const [titulo, setTitulo] = useState(
    "La mejor ropa deportiva para tu rendimiento"
  );

  return (
    <section className="hero">
      <h1>{titulo}</h1>

      <p>
        Calidad, comodidad y estilo para entrenar todos los días.
      </p>

      <button
        onClick={() =>
          setTitulo("Descuentos de hasta el 40% esta semana")
        }
      >
        Ver Promoción
      </button>
    </section>
  );
}

export default Hero;