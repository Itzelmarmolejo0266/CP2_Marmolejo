function ProductCard({ nombre, precio, imagen }) {
  const comprar = () => {
    alert(`${nombre} agregado al carrito  de "DC SPORTS"`);
  };

  return (
    <div className="card">
      <img src={imagen} alt={nombre} />

      <h3>{nombre}</h3>

      <p>${precio}</p>

      <button onClick={comprar}>
        Comprar
      </button>
    </div>
  );
}

export default ProductCard;