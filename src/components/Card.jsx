function Card({ guitarra }) {
  const { name, image, description, price } = guitarra;

  return (
    <div style={styles.card}>
      <img
        src={`/img/${image}.jpg`}
        alt={`Guitarra ${name}`}
        style={styles.imagen}
      />
      <div style={styles.info}>
        <h3 style={styles.nombre}>{name}</h3>
        <p style={styles.descripcion}>{description}</p>
        <p style={styles.precio}>${price}</p>
        <button style={styles.boton}>AGREGAR AL CARRITO</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px 0',
    borderBottom: '1px solid #e0e0e0',
  },
  imagen: {
    width: '150px',
    objectFit: 'contain',
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    margin: '0 0 10px 0',
    textTransform: 'uppercase',
  },
  descripcion: {
    color: '#555',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    margin: '0 0 10px 0',
  },
  precio: {
    color: '#fe7820',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
  },
  boton: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    fontWeight: 'bold',
    letterSpacing: '1px',
    width: '100%',
  },
};

export default Card;