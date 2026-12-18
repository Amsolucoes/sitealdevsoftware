// ============================================================
//  CLIENTES / PARCEIROS que aparecem no site
//  (seção "Quem confia na AL Dev Software")
// ============================================================
//
//  COMO ADICIONAR UM CLIENTE (só quem AUTORIZOU aparecer!):
//   1. Coloque o arquivo da logo na pasta  public/clientes/
//      (de preferência .svg ou .png com fundo transparente ou branco).
//   2. Copie um bloco { ... } abaixo, cole no fim da lista e troque:
//        nome     -> nome da empresa (obrigatório)
//        logo     -> '/clientes/nome-do-arquivo.png' (obrigatório)
//        segmento -> ex.: 'Moda feminina' (opcional)
//        site     -> link completo, ex.: 'https://www.empresa.com.br' (opcional)
//   3. Apague os itens de EXEMPLO (os que têm  exemplo: true).
//
//  Se a lista ficar vazia, a seção inteira some do site sozinha.
// ============================================================

export const CLIENTES = [
  // --- EXEMPLOS: nomes e logos FICTÍCIOS. Troque pelos clientes reais autorizados. ---
  { nome: 'Padaria Exemplo', logo: '/clientes/exemplo-1.svg', segmento: 'Alimentação', exemplo: true },
  { nome: 'Loja Modelo', logo: '/clientes/exemplo-2.svg', segmento: 'Moda e acessórios', exemplo: true },
  { nome: 'Oficina Central Exemplo', logo: '/clientes/exemplo-3.svg', segmento: 'Oficina mecânica', exemplo: true },
  { nome: 'Boutique Amostra', logo: '/clientes/exemplo-4.svg', segmento: 'Bijuterias', exemplo: true },
]
