// Lógica pura do tema claro/escuro. O React e o script do index.html usam as mesmas regras.

export const CHAVE_TEMA = 'aldev:tema'
const COR_ESCURO = '#0c0a09'
const COR_CLARO = '#faf6ef'

const valido = t => t === 'dark' || t === 'light'

// Primeira visita: segue o sistema. Escolha manual guardada: vale mais.
export function resolverTemaInicial({ salvo, sistemaEscuro } = {}) {
  if (valido(salvo)) return salvo
  if (sistemaEscuro === false) return 'light'
  return 'dark'
}

export function alternarTema(atual) {
  return atual === 'light' ? 'dark' : 'light'
}

export function lerTemaSalvo(storage) {
  try {
    const v = storage?.getItem(CHAVE_TEMA)
    return valido(v) ? v : null
  } catch {
    return null
  }
}

export function salvarTema(storage, tema) {
  try {
    storage?.setItem(CHAVE_TEMA, tema)
  } catch {
    /* navegador bloqueou o armazenamento: o tema vale só nesta visita */
  }
}

export function corDoTema(tema) {
  return tema === 'light' ? COR_CLARO : COR_ESCURO
}

// Tema que vale agora (usa o navegador). Fica fora dos testes puros acima.
export function temaAtual() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

export function aplicarTema(tema) {
  const raiz = document.documentElement
  raiz.setAttribute('data-theme', tema)
  raiz.style.colorScheme = tema
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', corDoTema(tema))
}
