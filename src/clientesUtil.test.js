import { describe, it, expect } from 'vitest'
import { prepararClientes, iniciais } from './clientesUtil'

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
