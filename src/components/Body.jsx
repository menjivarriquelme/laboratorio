import { db } from '../data/db';
import Card from './Card';

function Body() {
  return (
    <main style={styles.main}>
      <h2 style={styles.titulo}>Nuestra Colección</h2>
      <div style={styles.grid}>
        {db.map((guitarra) => (
          <Card key={guitarra.id} guitarra={guitarra} />
        ))}
      </div>
    </main>
  );
}

const styles = {
  main: {
    width: '90%',
    margin: '0 auto',
    padding: '40px 0',
  },
  titulo: {
    textAlign: 'center',
    color: '#fe7820',
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '40px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
  },
};

export default Body;