import { shortcuts, type ShortcutId } from '@/lib/brand'

/** Ícone oficial (circular, colorido) da marca, usado no topo das seções. */
export function SectionIcon({ id }: { id: ShortcutId }) {
  const s = shortcuts.find((x) => x.id === id)!
  return <img src={s.icon} alt="" width={56} height={56} className="section-icon" loading="lazy" decoding="async" />
}
