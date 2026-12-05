import { Destaques } from '@/components/story/Destaques'
import { Entrega } from '@/components/story/Entrega'
import { Etapas } from '@/components/story/Etapas'
import { Hero } from '@/components/story/Hero'
import { Localizacao } from '@/components/story/Localizacao'
import { Sobre } from '@/components/story/Sobre'
import { getCapitulos, getConfigLoja, getEtapas, getDestaques } from '@/lib/sanity/data'

export default async function Home() {
  const [config, categorias, destaques, capitulos] = await Promise.all([
    getConfigLoja(),
    getEtapas(),
    getDestaques(),
    getCapitulos(),
  ])

  return (
    <>
      <Hero whatsapp={config.whatsapp} />
      <Etapas categorias={categorias} />
      <Destaques produtos={destaques} whatsapp={config.whatsapp} />
      <Entrega entrega={config.entrega} />
      <Sobre capitulos={capitulos} />
      <Localizacao config={config} />
    </>
  )
}
