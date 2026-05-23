function Header() {
  return (
    <header style={styles.header}> 
      <div style={styles.contenedor}>
        <div style={styles.logo}>
          <img src="/img/logo.svg" alt="Logo GuitarLA" style={styles.logoImg} />
        </div>
        <nav>
          <img src="/img/carrito.png" alt="Carrito" style={styles.carrito} />
        </nav>
      </div>
    </header>
  );
  //Lo hice yo
}

const styles = {
  header: {
    backgroundImage: 'url(/img/header.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '20px 0',
    minHeight: '150px',
    display: 'flex',
    alignItems: 'center',
  },
  contenedor: {
    width: '90%',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoImg: {
    width: '50px',
  },
  logoBlanco: {
    color: '#fff',
    fontSize: '2rem',
    fontWeight: 'bold',
  },
  logoNaranja: {
    color: '#fe7820',
    fontSize: '2rem',
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#fff',
    margin: 0,
    fontSize: '0.8rem',
    letterSpacing: '2px',
  },
  carrito: {
    width: '40px',
    filter: 'invert(1)',
  },
};

export default Header;