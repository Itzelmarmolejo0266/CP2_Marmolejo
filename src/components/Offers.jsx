import { useState } from "react";

function Offers() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <section className="offers">
      <h2>Promociones Especiales</h2>

      <button
        onClick={() => setMostrar(!mostrar)}
      >
        {mostrar
          ? "Ocultar Promoción"
          : "Mostrar Promoción"}
      </button>

      {mostrar && (
    
        <p>
         
          Compra 2 prendas y recibe un 20% de descuento.
        </p>
      )}
    </section>
  );
}

export default Offers;