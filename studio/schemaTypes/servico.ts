import { defineField, defineType } from 'sanity'

export const servico = defineType({
  name: 'servico',
  title: 'Serviço',
  type: 'document',
  fields: [
    defineField({ name: 'nome', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'nome' }, validation: (r) => r.required() }),
    defineField({ name: 'descricao', title: 'Descrição', type: 'text', rows: 3 }),
    defineField({ name: 'icone', title: 'Ícone', type: 'image' }),
    defineField({ name: 'prazo', type: 'string', description: 'Ex.: "No mesmo dia"' }),
    defineField({ name: 'areaAtendimento', title: 'Área de atendimento', type: 'string' }),
    defineField({ name: 'ctaTexto', title: 'Texto do botão', type: 'string', initialValue: 'Pedir pelo WhatsApp' }),
  ],
})
