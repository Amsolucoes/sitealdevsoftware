// Lógica pura do filtro por tipo (categoria) da página Compras.
// Sem React aqui: assim dá para testar com `npm test`.

export const TIPO_SEM_CATEGORIA = '__outros'
const NOME_SEM_CATEGORIA = 'Outros'

// minúsculas e sem acento, para a busca achar "termica" em "térmica"
function normalizar(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function chaveDoProduto(p) {
  return p?.categoria ? String(p.categoria) : TIPO_SEM_CATEGORIA
}

function nomeDoTipo(chave, categorias) {
  if (chave === TIPO_SEM_CATEGORIA) return NOME_SEM_CATEGORIA
  return (categorias ?? []).find(c => c.chave === chave)?.nome ?? chave
}

function combinaBusca(p, categorias, busca) {
  const termo = normalizar(busca).trim()
  if (!termo) return true
  const alvo = normalizar(`${p.nome ?? ''} ${p.descricao ?? ''} ${nomeDoTipo(chaveDoProduto(p), categorias)}`)
  return alvo.includes(termo)
}

// Lista de tipos que têm produto: [{ chave, nome, total }].
// Ordem: a da API; depois tipos desconhecidos; "Outros" por último.
// `total` respeita a busca (se houver), para a contagem bater com o que aparece.
export function agruparTipos(produtos, categorias, { busca = '' } = {}) {
  const lista = produtos ?? []
  const existentes = new Set(lista.map(chaveDoProduto))
  const ordem = (categorias ?? []).map(c => c.chave).filter(k => existentes.has(k))
  for (const k of existentes) {
    if (k !== TIPO_SEM_CATEGORIA && !ordem.includes(k)) ordem.push(k)
  }
  if (existentes.has(TIPO_SEM_CATEGORIA)) ordem.push(TIPO_SEM_CATEGORIA)

  return ordem.map(chave => ({
    chave,
    nome: nomeDoTipo(chave, categorias),
    total: lista.filter(p => chaveDoProduto(p) === chave && combinaBusca(p, categorias, busca)).length,
  }))
}

// Aplica tipo + busca juntos. tipo '' = Todos.
export function filtrarProdutos(produtos, categorias, { tipo = '', busca = '' } = {}) {
  return (produtos ?? [])
    .filter(p => !tipo || chaveDoProduto(p) === tipo)
    .filter(p => combinaBusca(p, categorias, busca))
}

// ---- parâmetro ?tipo= da URL ----

export function lerTipoDaUrl(searchParams) {
  return (searchParams.get('tipo') ?? '').trim()
}

// Devolve uma cópia dos parâmetros com o tipo trocado (mantém ?carrinho=1 etc.).
export function escreverTipoNaUrl(searchParams, tipo) {
  const novo = new URLSearchParams(searchParams)
  if (tipo) novo.set('tipo', tipo)
  else novo.delete('tipo')
  return novo
}

// Link compartilhado com um tipo que não existe (mais) cai em "Todos".
export function tipoExiste(tipo, tipos) {
  return !tipo || (tipos ?? []).some(t => t.chave === tipo)
}
