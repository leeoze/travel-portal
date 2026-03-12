import { destinos } from '@/data/destinos';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return destinos.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props) {
  const destino = destinos.find((d) => d.id === params.id);
  if (!destino) return { title: 'Não encontrado' };
  return { title: `${destino.nome} — Voyager` };
}

export default function DestinoPage({ params }: Props) {
  const destino = destinos.find((d) => d.id === params.id);
  if (!destino) notFound();

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <Link href="/destinos" className={styles.back}>← Voltar aos destinos</Link>

        <img
          src={destino.imagem}
          alt={destino.nome}
          className={styles.image}
        />

        <div className={styles.content}>
          <p className={styles.pais}>{destino.pais}</p>
          <h1 className={styles.nome}>{destino.nome}</h1>
          <p className={styles.descricao}>{destino.descricao}</p>
        </div>
      </div>
    </div>
  );
}
