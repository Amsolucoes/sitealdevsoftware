import { useState, useEffect } from 'react'
import { alternarTema, aplicarTema, lerTemaSalvo, salvarTema, temaAtual } from './tema'

function guardar() {
  try { return window.localStorage } catch { return null }
}

// Hook: tema atual + função para alternar (guarda a escolha do visitante).
export function useTema() {
  const [tema, setTema] = useState(temaAtual)

  // Enquanto o visitante não escolheu, acompanha mudanças do sistema.
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq) return
    const aoMudar = e => {
      if (lerTemaSalvo(guardar())) return
      const novo = e.matches ? 'dark' : 'light'
      aplicarTema(novo)
      setTema(novo)
    }
    mq.addEventListener?.('change', aoMudar)
    return () => mq.removeEventListener?.('change', aoMudar)
  }, [])

  function alternar() {
    const novo = alternarTema(tema)
    aplicarTema(novo)
    salvarTema(guardar(), novo)
    setTema(novo)
  }
  return { tema, alternar }
}

// Botão sol/lua. Mostra o ícone do tema PARA O QUAL vai trocar.
export function BotaoTema({ className = '', comTexto = false }) {
  const { tema, alternar } = useTema()
  const paraClaro = tema === 'dark'
  const rotulo = paraClaro ? 'Tema claro' : 'Tema escuro'
  return (
    <button
      type="button"
      className={`tema-toggle ${className}`.trim()}
      onClick={alternar}
      aria-label={rotulo}
      title={rotulo}>
      {paraClaro ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
      {comTexto && <span>{rotulo}</span>}
    </button>
  )
}
