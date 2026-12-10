import { Destaques } from '@/components/story/Destaques'
import { Entrega } from '@/components/story/Entrega'
import { Etapas } from '@/components/story/Etapas'
import { Hero } from '@/components/story/Hero'
import { Localizacao } from '@/components/story/Localizacao'
import { Promocoes } from '@/components/story/Promocoes'
import { Sobre } from '@/components/story/Sobre'
import { getCapitulos, getConfigLoja, getDestaques, getEtapas, getPromocoes } from '@/lib/sanity/data'

export default async function Home() {
  const [config, categorias, promocoes, destaques, capitulos] = await Promise.all([
    getConfigLoja(),
    getEtapas(),
    getPromocoes(),
    getDestaques(),
    getCapitulos(),
  ])

  return (
    <>
      <Hero whatsapp={config.whatsapp} />
      <Etapas categorias={categorias} />
      <Promocoes promocoes={promocoes} whatsapp={config.whatsapp} />
      <Destaques produtos={destaques} />
      <Entrega entrega={config.entrega} />
      <Sobre capitulos={capitulos} />
      <Localizacao config={config} />
    </>
  )
}
