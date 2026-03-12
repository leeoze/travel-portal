'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            Voyager
          </Link>
          <nav className={styles.nav}>
            <Link
              href="/"
              className={pathname === '/' ? styles.linkActive : styles.link}
            >
              Início
            </Link>
            <Link
              href="/destinos"
              className={pathname === '/destinos' ? styles.linkActive : styles.link}
            >
              Destinos
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Voyager — Portal de Viagens</p>
      </footer>
    </div>
  );
}
