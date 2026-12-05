import type { ConfigLoja } from '@/types/content'
import { EntregaForm } from './EntregaForm'
import { MatheusSticker } from './MatheusSticker'
import { SectionIcon } from './SectionIcon'
import styles from './Entrega.module.css'

export function Entrega({ entrega }: { entrega: ConfigLoja['entrega'] }) {
  return (
    <section id="entrega" className={`section ${styles.entrega}`} aria-labelledby="entrega-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <SectionIcon id="entrega" />
          <h2 id="entrega-title">A gente leva na obra.</h2>
          <p className="lead">{entrega.texto}</p>
          <dl className={styles.facts}>
            <div>
              <dt>Raio</dt>
              <dd>até {entrega.raioKm} km</dd>
            </div>
            {entrega.taxa && (
              <div>
                <dt>Taxa</dt>
                <dd>{entrega.taxa}</dd>
              </div>
            )}
          </dl>
          <div className={styles.mascote} aria-hidden>
            <MatheusSticker pose="chave" outline sizes="(min-width: 56rem) 220px, 42vw" />
          </div>
        </div>
        <EntregaForm />
      </div>
    </section>
  )
}
