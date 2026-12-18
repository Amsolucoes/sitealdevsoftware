import { describe, it, expect } from 'vitest'
import {
  TIPO_SEM_CATEGORIA,
  agruparTipos,
  filtrarProdutos,
  lerTipoDaUrl,
  escreverTipoNaUrl,
  tipoExiste,
} from './filtro'

const categorias = [
  { id: 1, chave: 'leitor', nome: 'Leitor de código de barras' },
  { id: 2, chave: 'impressora', nome: 'Impressora' },
  { id: 3, chave: 'etiqueta', nome: 'Etiquetas' },
]
const produtos = [
  { id: 1, nome: 'Leitor USB', descricao: 'Leitor com fio', categoria: 'leitor' },
  { id: 2, nome: 'Leitor Bluetooth', descricao: 'Sem fio', categoria: 'leitor' },
  { id: 3, nome: 'Impressora térmica', descricao: 'Cupom não fiscal', categoria: 'impressora' },
  { id: 4, nome: 'Rolo avulso', descricao: 'Sem tipo', categoria: null },
  { id: 5, nome: 'Cabo', descricao: 'Cabo especial', categoria: 'desconhecida' },
]

describe('agruparTipos', () => {
  it('conta produtos por tipo, na ordem da API, e inclui só tipos com produto', () => {
    const r = agruparTipos(produtos, categorias)
    expect(r.map(t => [t.chave, t.total])).toEqual([
      ['leitor', 2],
      ['impressora', 1],
      ['desconhecida', 1],
      [TIPO_SEM_CATEGORIA, 1],
    ])
  })
  it('usa o nome da API; se não houver, usa a própria chave', () => {
    const r = agruparTipos(produtos, categorias)
    expect(r[0].nome).toBe('Leitor de código de barras')
    expect(r.find(t => t.chave === 'desconhecida').nome).toBe('desconhecida')
    expect(r.find(t => t.chave === TIPO_SEM_CATEGORIA).nome).toBe('Outros')
  })
  it('a contagem respeita a busca, mantendo o tipo com 0', () => {
    const r = agruparTipos(produtos, categorias, { busca: 'sem fio' })
    expect(r.find(t => t.chave === 'leitor').total).toBe(1)
    expect(r.find(t => t.chave === 'impressora').total).toBe(0)
  })
  it('sem produtos devolve lista vazia', () => {
    expect(agruparTipos([], categorias)).toEqual([])
    expect(agruparTipos(undefined, undefined)).toEqual([])
  })
})

describe('filtrarProdutos', () => {
  it('sem tipo nem busca devolve tudo', () => {
    expect(filtrarProdutos(produtos, categorias, {})).toHaveLength(5)
  })
  it('filtra por tipo', () => {
    expect(filtrarProdutos(produtos, categorias, { tipo: 'leitor' }).map(p => p.id)).toEqual([1, 2])
  })
  it('filtra os sem categoria', () => {
    expect(filtrarProdutos(produtos, categorias, { tipo: TIPO_SEM_CATEGORIA }).map(p => p.id)).toEqual([4])
  })
  it('combina tipo e busca (sem diferenciar maiúsculas e acentos)', () => {
    expect(filtrarProdutos(produtos, categorias, { tipo: 'leitor', busca: 'BLUETOOTH' }).map(p => p.id)).toEqual([2])
    expect(filtrarProdutos(produtos, categorias, { busca: 'termica' }).map(p => p.id)).toEqual([3])
  })
  it('a busca também olha o nome do tipo', () => {
    expect(filtrarProdutos(produtos, categorias, { busca: 'etiquetas' })).toHaveLength(0)
    expect(filtrarProdutos(produtos, categorias, { busca: 'código de barras' }).map(p => p.id)).toEqual([1, 2])
  })
  it('tipo e busca sem resultado devolvem lista vazia', () => {
    expect(filtrarProdutos(produtos, categorias, { tipo: 'impressora', busca: 'leitor' })).toEqual([])
  })
})

describe('parâmetro ?tipo= da URL', () => {
  it('lê o tipo', () => {
    expect(lerTipoDaUrl(new URLSearchParams('tipo=leitor'))).toBe('leitor')
    expect(lerTipoDaUrl(new URLSearchParams(''))).toBe('')
    expect(lerTipoDaUrl(new URLSearchParams('tipo=%20%20'))).toBe('')
  })
  it('escreve o tipo preservando os outros parâmetros', () => {
    const novo = escreverTipoNaUrl(new URLSearchParams('carrinho=1'), 'impressora')
    expect(novo.get('tipo')).toBe('impressora')
    expect(novo.get('carrinho')).toBe('1')
  })
  it('"Todos" remove o parâmetro e não altera o original', () => {
    const orig = new URLSearchParams('tipo=leitor&carrinho=1')
    const novo = escreverTipoNaUrl(orig, '')
    expect(novo.has('tipo')).toBe(false)
    expect(novo.get('carrinho')).toBe('1')
    expect(orig.get('tipo')).toBe('leitor')
  })
  it('codifica caracteres especiais e lê de volta igual', () => {
    const novo = escreverTipoNaUrl(new URLSearchParams(), 'a&b c')
    expect(lerTipoDaUrl(new URLSearchParams(novo.toString()))).toBe('a&b c')
  })
})

describe('tipoExiste', () => {
  const tipos = agruparTipos(produtos, categorias)
  it('reconhece tipos da lista e rejeita lixo da URL', () => {
    expect(tipoExiste('leitor', tipos)).toBe(true)
    expect(tipoExiste('naoexiste', tipos)).toBe(false)
    expect(tipoExiste('', tipos)).toBe(true)
  })
})
