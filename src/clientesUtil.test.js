import { describe, it, expect } from 'vitest'
import { prepararClientes, iniciais, clientesVisiveis } from './clientesUtil'

describe('iniciais', () => {
  it('pega a primeira letra de até duas palavras', () => {
    expect(iniciais('Padaria Exemplo')).toBe('PE')
    expect(iniciais('Loja Modelo Centro')).toBe('LM')
    expect(iniciais('  oficina  ')).toBe('O')
    expect(iniciais('')).toBe('')
  })
})

describe('prepararClientes', () => {
  it('lista vazia, nula ou inválida vira [] (a seção some)', () => {
    expect(prepararClientes([])).toEqual([])
    expect(prepararClientes(undefined)).toEqual([])
    expect(prepararClientes('x')).toEqual([])
  })
  it('descarta itens sem nome ou sem logo', () => {
    const r = prepararClientes([
      { nome: 'A', logo: '/clientes/a.svg' },
      { nome: '', logo: '/clientes/b.svg' },
      { nome: 'C' },
      null,
    ])
    expect(r.map(c => c.nome)).toEqual(['A'])
  })
  it('tira espaços sobrando e mantém segmento', () => {
    const [c] = prepararClientes([{ nome: '  Loja X ', logo: ' /clientes/x.svg ', segmento: ' Moda ' }])
    expect(c).toMatchObject({ nome: 'Loja X', logo: '/clientes/x.svg', segmento: 'Moda' })
  })
  it('site: só aceita http/https; o resto é ignorado (segurança)', () => {
    const r = prepararClientes([
      { nome: 'A', logo: '/a.svg', site: 'https://a.com.br' },
      { nome: 'B', logo: '/b.svg', site: 'javascript:alert(1)' },
      { nome: 'C', logo: '/c.svg', site: 'a.com.br' },
    ])
    expect(r[0].site).toBe('https://a.com.br')
    expect(r[1].site).toBeUndefined()
    expect(r[2].site).toBeUndefined()
  })
  it('marca exemplos', () => {
    const [c] = prepararClientes([{ nome: 'A', logo: '/a.svg', exemplo: true }])
    expect(c.exemplo).toBe(true)
  })
})

describe('clientesVisiveis', () => {
  const lista = [
    { nome: 'Real', logo: '/real.svg' },
    { nome: 'Exemplo', logo: '/ex.svg', exemplo: true },
  ]
  it('no site publicado esconde os clientes de EXEMPLO', () => {
    expect(clientesVisiveis(lista, false).map(c => c.nome)).toEqual(['Real'])
  })
  it('em desenvolvimento mostra os exemplos para dar para ver o layout', () => {
    expect(clientesVisiveis(lista, true).map(c => c.nome)).toEqual(['Real', 'Exemplo'])
  })
  it('se só sobrarem exemplos no site publicado, a lista fica vazia (a seção some)', () => {
    expect(clientesVisiveis([lista[1]], false)).toEqual([])
  })
  it('lista inválida vira vazia', () => {
    expect(clientesVisiveis(null, false)).toEqual([])
  })
})
