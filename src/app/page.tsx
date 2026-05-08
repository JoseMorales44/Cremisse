import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
      <h1 className="title-elegant" style={{ fontSize: '4rem', marginBottom: '1rem' }}>Cremisse</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Elegancia que se saborea.</p>
      
      <Link href="/product/1" style={{
        backgroundColor: 'var(--accent-gold)',
        color: '#000',
        padding: '1rem 2rem',
        borderRadius: '30px',
        fontWeight: 'bold',
        textDecoration: 'none'
      }}>
        Ver Producto Estrella
      </Link>
    </div>
  );
}
