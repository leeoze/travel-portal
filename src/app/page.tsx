import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Descubra o mundo</h1>
        <p className={styles.subtitle}>
          Explore destinos incríveis ao redor do planeta. Cada lugar tem uma história para contar.
        </p>
        <Link href="/destinos" className={styles.btn}>
          Ver destinos
        </Link>
      </section>
    </div>
  );
}
