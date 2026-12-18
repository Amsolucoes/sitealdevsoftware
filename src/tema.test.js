import { describe, it, expect } from 'vitest'
import { resolverTemaInicial, alternarTema, lerTemaSalvo, salvarTema, corDoTema, CHAVE_TEMA } from './tema'

describe('resolverTemaInicial', () => {
  it('sem escolha salva, segue o sistema do visitante', () => {
    expect(resolverTemaInicial({ salvo: null, sistemaEscuro: true })).toBe('dark')
    expect(resolverTemaInicial({ salvo: null, sistemaEscuro: false })).toBe('light')
  })
  it('a escolha manual vale mais que o sistema', () => {
    expect(resolverTemaInicial({ salvo: 'light', sistemaEscuro: true })).toBe('light')
    expect(resolverTemaInicial({ salvo: 'dark', sistemaEscuro: false })).toBe('dark')
  })
  it('valor salvo inválido é ignorado', () => {
    expect(resolverTemaInicial({ salvo: 'roxo', sistemaEscuro: false })).toBe('light')
    expect(resolverTemaInicial({ salvo: '', sistemaEscuro: true })).toBe('dark')
  })
  it('sem informação nenhuma, usa o escuro (padrão do site)', () => {
    expect(resolverTemaInicial({})).toBe('dark')
    expect(resolverTemaInicial()).toBe('dark')
  })
})

describe('alternarTema', () => {
  it('troca claro e escuro', () => {
    expect(alternarTema('dark')).toBe('light')
    expect(alternarTema('light')).toBe('dark')
  })
  it('valor estranho vira claro (vindo do escuro padrão)', () => {
    expect(alternarTema(undefined)).toBe('light')
  })
})

describe('armazenamento (localStorage com try/catch)', () => {
  function memoria() {
    const d = {}
    return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v) } }
  }
  const quebrado = {
    getItem() { throw new Error('bloqueado') },
    setItem() { throw new Error('bloqueado') },
  }
  it('salva e lê', () => {
    const st = memoria()
    salvarTema(st, 'light')
    expect(st.getItem(CHAVE_TEMA)).toBe('light')
    expect(lerTemaSalvo(st)).toBe('light')
  })
  it('lê null quando não há nada ou o valor é inválido', () => {
    const st = memoria()
    expect(lerTemaSalvo(st)).toBeNull()
    st.setItem(CHAVE_TEMA, 'xyz')
    expect(lerTemaSalvo(st)).toBeNull()
  })
  it('não quebra se o navegador bloquear o armazenamento', () => {
    expect(lerTemaSalvo(quebrado)).toBeNull()
    expect(() => salvarTema(quebrado, 'dark')).not.toThrow()
    expect(lerTemaSalvo(undefined)).toBeNull()
  })
})

describe('corDoTema (meta theme-color)', () => {
  it('uma cor por tema', () => {
    expect(corDoTema('dark')).toBe('#0c0a09')
    expect(corDoTema('light')).toMatch(/^#[0-9a-f]{6}$/i)
    expect(corDoTema('light')).not.toBe(corDoTema('dark'))
  })
})
