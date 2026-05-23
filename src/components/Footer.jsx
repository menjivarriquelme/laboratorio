function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.texto}>GuitarLA &copy; Todos los derechos reservados</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#1a1a1a',
    padding: '20px',
    textAlign: 'center',
    marginTop: '40px',
  },
  texto: {
    color: '#fff',
    margin: 0,
    fontSize: '0.9rem',
  },
};

export default Footer;