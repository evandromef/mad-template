# Overview — Dashboard (dashboard.html)

## Objetivo

Ser a tela inicial após a autenticação, oferecendo uma visão consolidada ou individual da carteira. Os dados exibidos são demonstrativos e organizam as informações exigidas para patrimônio, composição, posições e proventos.

## Layout e UI/UX

A página adota fundo preto, linhas de divisão de 1 px e tipografia técnica do design system. A hierarquia é: cabeçalho global, indicadores financeiros, atalhos operacionais e quatro blocos analíticos de tabela.

Cada tabela possui uma área reservada imediatamente abaixo dela, identificada como gráfico futuro. Não há gráfico desenhado ou dependência de biblioteca de gráficos nesta etapa.

| Bloco | Informação apresentada | Reserva futura |
|---|---|---|
| Evolução patrimonial | Valor investido, patrimônio e variação percentual mensal | Gráfico de linha de evolução |
| Alocação por classe | Ações e FIIs, quantidade, valor e percentual | Gráfico de distribuição por classe |
| Alocação por ativo | Posições, valor investido, valor de mercado, cotação, lucro e peso | Gráfico de distribuição por ativo |
| Proventos mensais | Dividendos, JCP, rendimentos de FII e total | Gráfico de barras de proventos |

## Componentes e comportamento

- O seletor alterna os indicadores de resumo entre Carteira Principal e Visão Consolidada usando dados demonstrativos locais.
- `ATUALIZAR COTAÇÕES` apresenta um estado temporário de atualização e confirma a conclusão na região de status.
- Os filtros de período atualizam o estado visual e anunciam a seleção; os dados da tabela permanecem demonstrativos nesta versão.
- A tabela de alocação por ativo possui filtros `Todos`, `Ações` e `FIIs`, que exibem somente as linhas do tipo selecionado.
- Os atalhos rápidos anunciam, sem navegar, as funções que serão implementadas nos módulos correspondentes.
- As tabelas usam rolagem horizontal em telas estreitas para preservar legibilidade dos dados financeiros.

## Responsividade

Em desktop, os indicadores ficam em quatro colunas e os dois primeiros blocos analíticos em duas colunas. Em telas menores, indicadores e blocos passam a uma coluna. A navegação horizontal e as tabelas continuam utilizáveis com rolagem lateral, sem cortar colunas.

## Acessibilidade

O conteúdo usa landmarks semânticos, títulos associados às seções, captions nas tabelas, link para pular ao conteúdo, foco visível e regiões `aria-live` para alterações de status e interações demonstrativas.
