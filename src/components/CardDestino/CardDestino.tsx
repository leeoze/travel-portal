import Link from 'next/link';
import { Destino } from '@/types/destino';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({ destino }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>
      <img
        src={destino.imagem}
        alt={destino.nome}
        className={styles.image}
      />
      <div className={styles.body}>
        <p className={styles.pais}>{destino.pais}</p>
        <h3 className={styles.nome}>{destino.nome}</h3>
        <p className={styles.descricao}>{destino.descricao}</p>
      </div>
    </Link>
  );
}
