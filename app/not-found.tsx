import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: 'var(--space-16)', display: 'grid', gap: 'var(--space-4)' }}>
      <h1>Ih, não achamos essa página.</h1>
      <p>Mas material pra obra a gente tem de sobra.</p>
      <Link href="/produtos" className="btn btn-ink" style={{ justifySelf: 'start' }}>
        Ver produtos
      </Link>
    </div>
  )
}
