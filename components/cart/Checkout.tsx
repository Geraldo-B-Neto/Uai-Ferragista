'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { formatPreco, unidadeLabel, whatsappLink } from '@/lib/brand'
import { conferirCarrinho } from '@/lib/cart/actions'
import { ehDinheiro, mensagemPedido, resumo, type DadosPedido } from '@/lib/cart/pedido'
import { atualizarComCatalogo, definirQtd, esvaziar, useCarrinho, useNoCliente } from '@/lib/cart/store'
import { track } from '@/lib/track'
import { Stepper } from './AddToCart'
import styles from './Checkout.module.css'

type Props = { whatsapp: string; formas: string[]; taxaEntrega?: string }
type Erros = Partial<Record<'nome' | 'endereco' | 'pagamento', string>>

const texto = (fd: FormData, campo: string, max: number) => String(fd.get(campo) ?? '').trim().slice(0, max)

export function Checkout({ whatsapp, formas, taxaEntrega }: Props) {
  const itens = useCarrinho()
  const noCliente = useNoCliente()
  const [recebimento, setRecebimento] = useState<DadosPedido['recebimento']>('retirada')
  const [pagamento, setPagamento] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [aviso, setAviso] = useState('')
  const [enviado, setEnviado] = useState<string | null>(null)
  const [finalizado, setFinalizado] = useState(false)
  const conferido = useRef(false)

  // Uma vez por visita: confere preço e estoque com o catálogo (o carrinho pode ter dias).
  useEffect(() => {
    if (!noCliente || conferido.current || itens.length === 0) return
    conferido.current = true
    conferirCarrinho(itens.map((i) => i.id)).then((atuais) => {
      if (atuais.length && atualizarComCatalogo(atuais)) setAviso('Alguns preços mudaram desde que você adicionou. Já atualizamos aqui.')
    })
  }, [noCliente, itens])

  if (!noCliente) {
    return <p className={styles.carregando}>Abrindo seu carrinho…</p>
  }

  if (finalizado) {
    return (
      <div className={styles.vazio}>
        <p className="lead">Valeu demais! A gente confere seu pedido e responde no WhatsApp rapidinho.</p>
        <Link href="/produtos" className="btn btn-ink">
          Voltar pro catálogo
        </Link>
      </div>
    )
  }

  if (itens.length === 0) {
    return (
      <div className={styles.vazio}>
        <p className="lead">Seu carrinho tá vazio. Dá uma olhada no catálogo e vai separando o material da obra.</p>
        <Link href="/produtos" className="btn btn-primary">
          Ver produtos
        </Link>
      </div>
    )
  }

  const { total, semPreco, volumes } = resumo(itens)

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const dados: DadosPedido = {
      nome: texto(fd, 'nome', 80),
      recebimento,
      endereco: texto(fd, 'endereco', 160),
      bairro: texto(fd, 'bairro', 60),
      pagamento,
      troco: texto(fd, 'troco', 20),
      obs: texto(fd, 'obs', 300),
    }
    const novos: Erros = {}
    if (dados.nome.length < 2) novos.nome = 'Fala seu nome pra gente.'
    if (recebimento === 'entrega' && (dados.endereco?.length ?? 0) < 5) novos.endereco = 'Informe o endereço da obra.'
    if (!pagamento) novos.pagamento = 'Escolha como vai pagar.'
    setErros(novos)
    if (Object.keys(novos).length) {
      const primeiro = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(novos)[0]}"]`)
      primeiro?.focus()
      return
    }

    const url = whatsappLink(whatsapp, mensagemPedido(itens, dados))
    track('whatsapp', 'pedido')
    setEnviado(url)
    // Mesmo gesto do toque: o navegador não bloqueia. Se bloquear, abre na própria aba.
    const janela = window.open(url, '_blank')
    if (janela) janela.opener = null
    else window.location.href = url
  }

  return (
    <div className={styles.grid}>
      <section aria-labelledby="itens-titulo" className={styles.itens}>
        <h2 id="itens-titulo" className={styles.subtitulo}>
          {volumes} {volumes === 1 ? 'item' : 'itens'}
        </h2>
        {aviso && (
          <p role="status" className={styles.aviso}>
            {aviso}
          </p>
        )}
        <ul className={styles.lista}>
          {itens.map((i) => {
            const un = unidadeLabel[i.unidade] ?? i.unidade
            return (
              <li key={i.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <Link href={`/produtos/${i.slug}`} className={styles.itemNome}>
                    {i.nome}
                  </Link>
                  <p className={styles.itemMeta}>
                    {i.preco === null ? 'Preço a consultar' : `${formatPreco(i.preco)} / ${un}`}
                    {!i.disponivel && ' · sob encomenda'}
                  </p>
                </div>
                <div className={styles.itemAcoes}>
                  <Stepper nome={i.nome} qtd={i.qtd} onChange={(n) => definirQtd(i.id, n)} />
                  <p className={styles.subtotal}>{i.preco === null ? 'a consultar' : formatPreco(i.preco * i.qtd)}</p>
                </div>
              </li>
            )
          })}
        </ul>
        <div className={styles.total}>
          <span>Total estimado</span>
          <strong className={styles.etiqueta}>{total > 0 ? formatPreco(total) : 'A consultar'}</strong>
        </div>
        {semPreco > 0 && total > 0 && (
          <p className={styles.nota}>
            + {semPreco === 1 ? '1 item' : `${semPreco} itens`} com preço a consultar. A loja te passa o valor no WhatsApp.
          </p>
        )}
      </section>

      {enviado ? (
        <section className={styles.enviado} aria-live="polite">
          <h2 className={styles.subtitulo}>Pedido montado!</h2>
          <p>Abrimos o WhatsApp com tudo escrito. Lá é só apertar enviar.</p>
          <a href={enviado} target="_blank" rel="noopener" className="btn btn-primary">
            Abrir o WhatsApp de novo
          </a>
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => {
              esvaziar()
              setFinalizado(true)
            }}
          >
            Já enviei, esvaziar carrinho
          </button>
          <button type="button" className={styles.linkBtn} onClick={() => setEnviado(null)}>
            Voltar e editar o pedido
          </button>
        </section>
      ) : (
        <form
          onSubmit={enviar}
          // Apaga o erro do campo assim que a pessoa mexe nele.
          onChange={(e) => {
            const campo = (e.target as unknown as HTMLInputElement).name as keyof Erros
            if (erros[campo]) setErros(({ [campo]: _, ...resto }) => resto)
          }}
          className={styles.form}
          noValidate
          aria-labelledby="dados-titulo"
        >
          <h2 id="dados-titulo" className={styles.subtitulo}>
            Seus dados
          </h2>

          <Campo nome="nome" rotulo="Seu nome" erro={erros.nome} autoComplete="name" />

          <fieldset className={styles.grupo}>
            <legend>Como você quer receber?</legend>
            <Opcao name="recebimento" value="retirada" checked={recebimento === 'retirada'} onChange={() => setRecebimento('retirada')}>
              Retiro na loja
            </Opcao>
            <Opcao name="recebimento" value="entrega" checked={recebimento === 'entrega'} onChange={() => setRecebimento('entrega')}>
              Entrega na obra
              {taxaEntrega && <small>Taxa: {taxaEntrega}</small>}
            </Opcao>
          </fieldset>

          {recebimento === 'entrega' && (
            <>
              <Campo nome="endereco" rotulo="Endereço da obra" erro={erros.endereco} autoComplete="street-address" />
              <Campo nome="bairro" rotulo="Bairro (opcional)" />
            </>
          )}

          <fieldset className={styles.grupo} aria-describedby={erros.pagamento ? 'pagamento-err' : 'pagamento-dica'}>
            <legend>Forma de pagamento</legend>
            <p id="pagamento-dica" className={styles.dica}>
              Nada é cobrado aqui no site. Você paga na loja ou na entrega, do jeito que escolher.
            </p>
            {formas.map((f) => (
              <Opcao key={f} name="pagamento" value={f} checked={pagamento === f} onChange={() => setPagamento(f)}>
                {f}
              </Opcao>
            ))}
            {erros.pagamento && (
              <small id="pagamento-err" className={styles.erro}>
                {erros.pagamento}
              </small>
            )}
          </fieldset>

          {ehDinheiro(pagamento) && <Campo nome="troco" rotulo="Troco pra quanto? (opcional)" inputMode="decimal" placeholder="Ex.: R$ 200" />}

          <label className={styles.campo}>
            <span>Observação (opcional)</span>
            <textarea name="obs" rows={3} maxLength={300} placeholder="Ex.: entregar depois das 14h" />
          </label>

          <button type="submit" className={`btn btn-primary ${styles.enviar}`}>
            Enviar pedido no WhatsApp
          </button>
        </form>
      )}
    </div>
  )
}

type CampoProps = React.InputHTMLAttributes<HTMLInputElement> & { nome: string; rotulo: string; erro?: string }

function Campo({ nome, rotulo, erro, ...rest }: CampoProps) {
  return (
    <label className={styles.campo}>
      <span>{rotulo}</span>
      <input
        name={nome}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${nome}-err` : undefined}
        maxLength={160}
        {...rest}
      />
      {erro && (
        <small id={`${nome}-err`} className={styles.erro}>
          {erro}
        </small>
      )}
    </label>
  )
}

type OpcaoProps = { name: string; value: string; checked: boolean; onChange: () => void; children: React.ReactNode }

function Opcao({ name, value, checked, onChange, children }: OpcaoProps) {
  return (
    <label className={styles.opcao}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span>{children}</span>
    </label>
  )
}
