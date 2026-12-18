// Lógica pura da seção "Quem confia na AL Dev Software".

export function iniciais(nome) {
  return String(nome ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join('')
}

function siteSeguro(site) {
  const v = String(site ?? '').trim()
  return /^https?:\/\//i.test(v) ? v : undefined
}

// Limpa a lista de src/clientes.js: descarta o que está incompleto.
// Se sobrar nada, a seção não aparece.
export function prepararClientes(lista) {
  if (!Array.isArray(lista)) return []
  return lista
    .filter(c => c && String(c.nome ?? '').trim() && String(c.logo ?? '').trim())
    .map(c => ({
      nome: String(c.nome).trim(),
      logo: String(c.logo).trim(),
      segmento: String(c.segmento ?? '').trim() || undefined,
      site: siteSeguro(c.site),
      exemplo: c.exemplo === true,
    }))
}

// No site publicado os clientes de EXEMPLO (exemplo: true) não aparecem; em desenvolvimento aparecem, só para ver o layout.
export function clientesVisiveis(lista, emDesenvolvimento) {
  return prepararClientes(lista).filter(c => emDesenvolvimento || !c.exemplo)
}
