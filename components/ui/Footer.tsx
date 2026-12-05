import Link from 'next/link'
import { MatheusSticker } from '@/components/story/MatheusSticker'
import { brand, whatsappLink } from '@/lib/brand'
import type { ConfigLoja } from '@/types/content'
import styles from './Footer.module.css'

/**
 * Rodapé tipográfico: o nome da loja ocupa a largura toda em Archivo condensada,
 * com o Matheus aparecendo por trás das letras. Sem JS, uma imagem lazy.
 */
export function Footer({ config }: { config: ConfigLoja }) {
  const ano = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.chamada}`}>
        <p className={styles.pergunta}>Faltou material na obra?</p>
        <a
          href={whatsappLink(config.whatsapp, 'Olá! Vim pelo site da Uai Ferragista.')}
          className="btn btn-primary"
          target="_blank"
          rel="noopener"
          data-track="whatsapp:rodape"
        >
          Chamar no WhatsApp
        </a>
      </div>

      <div className={`container ${styles.cols}`}>
        <div>
          <h2 className={styles.colTitle}>Loja</h2>
          <address className={styles.texto}>
            {config.endereco}
            <br />
            {config.cidade}
          </address>
          <a href={`tel:${config.telefone.replace(/\D/g, '')}`} className={styles.link}>
            {config.telefone}
          </a>
        </div>

        <div>
          <h2 className={styles.colTitle}>Horários</h2>
          <dl className={styles.horarios}>
            {config.horarios.map((h) => (
              <div key={h.dia}>
                <dt>{h.dia}</dt>
                <dd>{h.fechado ? 'Fechado' : `${h.abre}–${h.fecha}`}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Rodapé">
          <h2 className={styles.colTitle}>Navegue</h2>
          <ul className={styles.nav}>
            <li>
              <Link href="/produtos" className={styles.link}>
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/#entrega" className={styles.link}>
                Entrega
              </Link>
            </li>
            <li>
              <Link href="/#sobre" className={styles.link}>
                Sobre nós
              </Link>
            </li>
            <li>
              <Link href="/#localizacao" className={styles.link}>
                Como chegar
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className={styles.marca}>
        <div className={styles.mascote} aria-hidden>
          <MatheusSticker pose="joinha" sizes="(min-width: 64rem) 380px, 50vw" />
        </div>
        <p className={styles.wordmark} aria-hidden>
          <span>Uai</span>
          <span>Ferragista</span>
        </p>
      </div>

      <div className={`container ${styles.base}`}>
        <p>
          © {ano} {brand.nome}. {brand.fala}
        </p>
        <a href="#conteudo" className={styles.link}>
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}
