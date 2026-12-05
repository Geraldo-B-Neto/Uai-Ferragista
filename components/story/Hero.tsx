import Image from 'next/image'
import Link from 'next/link'
import { brand, whatsappLink } from '@/lib/brand'
import { MatheusSticker } from './MatheusSticker'
import styles from './Hero.module.css'

/**
 * Abertura: o Matheus fala o título. A placa é o h1; o mascote sai pela borda
 * inferior e invade a seção seguinte. Único momento de entrada animada da página.
 */
export function Hero({ whatsapp }: { whatsapp: string }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <header className={`${styles.marca} hero-in`}>
          <Image src={brand.logo.src} width={56} height={56} alt="" />
          <span>{brand.nome}</span>
        </header>

        <h1 id="hero-title" className={`${styles.placa} hero-placa`}>
          {brand.fala}
        </h1>

        <div className={styles.apoio}>
          <p className={`lead hero-in`} style={{ '--d': 3 } as React.CSSProperties}>
            Material de construção e ferragens, com entrega na sua obra.
          </p>
          <div className={`${styles.ctas} hero-in`} style={{ '--d': 4 } as React.CSSProperties}>
            <Link href="/produtos" className="btn btn-primary">
              Ver produtos
            </Link>
            <a
              href={whatsappLink(whatsapp, 'Olá! Vim pelo site da Uai Ferragista.')}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener"
              data-track="whatsapp:hero"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className={`${styles.mascote} hero-mascote`}>
          <MatheusSticker
            preload
            outline
            sizes="(min-width: 64rem) 440px, 58vw"
            quality={80}
            alt="Matheus, mascote da Uai Ferragista, fazendo sinal de positivo com uma chave inglesa na mão"
          />
        </div>
      </div>
    </section>
  )
}
