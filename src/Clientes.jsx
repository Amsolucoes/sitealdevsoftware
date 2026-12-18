import { CLIENTES } from './clientes'
import { clientesVisiveis } from './clientesUtil'

function Cartao({ c }) {
  const conteudo = (
    <>
      <span className="cliente-logo">
        <img src={c.logo} alt={c.nome} width="160" height="80" loading="lazy" decoding="async" />
      </span>
      <span className="cliente-nome">{c.nome}</span>
      {c.segmento && <span className="cliente-segmento">{c.segmento}</span>}
      {c.exemplo && <span className="cliente-exemplo">exemplo</span>}
    </>
  )
  return c.site
    ? <a className="cliente-card" href={c.site} target="_blank" rel="noreferrer noopener">{conteudo}</a>
    : <div className="cliente-card">{conteudo}</div>
}

export function Clientes() {
  const lista = clientesVisiveis(CLIENTES, import.meta.env.DEV)
  if (lista.length === 0) return null // sem clientes: a seção não aparece
  return (
    <section className="section" id="clientes">
      <div className="reveal">
        <div className="section-eyebrow">nossos clientes</div>
        <h2 className="section-title">Quem confia na AL Dev Software.</h2>
        <p className="section-lead">Lojas e empresas que já usam nossos sistemas no dia a dia.</p>
      </div>
      <div className="clientes-grid reveal">
        {lista.map(c => <Cartao key={c.nome} c={c} />)}
      </div>
    </section>
  )
}
