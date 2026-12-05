import type { ConfigLoja } from '@/types/content'
import { MatheusSticker } from './MatheusSticker'
import { SectionIcon } from './SectionIcon'
import styles from './Localizacao.module.css'

export function Localizacao({ config }: { config: ConfigLoja }) {
  return (
    <section id="localizacao" className={`section ${styles.loc}`} aria-labelledby="loc-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.endereco}>
          <div className={styles.head}>
            <div className={styles.headCopy}>
              <SectionIcon id="localizacao" />
              <h2 id="loc-title">Passa aqui, uai.</h2>
            </div>
            <div className={styles.mascote} aria-hidden>
              <MatheusSticker pose="planta" sizes="(min-width: 56rem) 148px, 25vw" />
            </div>
          </div>
          <address className="lead">
            {config.endereco}
            <br />
            {config.cidade}
          </address>
          <div className={styles.acoes}>
            {/* Link para o mapa em vez de iframe: nada de Google Maps pesado na carga. */}
            <a href={config.mapsUrl} target="_blank" rel="noopener" className="btn btn-primary" data-track="maps:localizacao">
              Abrir no mapa
            </a>
            <a href={`tel:${config.telefone.replace(/\D/g, '')}`} className="btn btn-ghost">
              Ligar {config.telefone}
            </a>
          </div>
        </div>

        <div id="horarios" className={styles.horarios}>
          <SectionIcon id="horarios" />
          <h3>Horários</h3>
          <table>
            <tbody>
              {config.horarios.map((h) => (
                <tr key={h.dia}>
                  <th scope="row">{h.dia}</th>
                  <td>{h.fechado ? 'Fechado' : `${h.abre}–${h.fecha}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
