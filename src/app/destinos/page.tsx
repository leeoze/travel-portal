import { destinos } from '@/data/destinos';
import CardDestino from '@/components/CardDestino/CardDestino';
import styles from './page.module.css';

export const metadata = {
  title: 'Destinos — Voyager',
};

export default function DestinosPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Destinos</h1>
        <p className={styles.subtitle}>{destinos.length} destinos selecionados para você explorar.</p>

        <div className={styles.grid}>
          {destinos.map((destino) => (
            <CardDestino key={destino.id} destino={destino} />
          ))}
        </div>
      </div>
    </div>
  );
}
