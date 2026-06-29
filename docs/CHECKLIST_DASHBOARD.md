# Checklist de Testes — Dashboard

## Layout & Responsividade

- [ ] Em desktop, a navegação, seletor de carteira e botão de atualização ficam legíveis e alinhados.
- [ ] A navegação do cabeçalho não exibe barra de rolagem vertical.
- [ ] Os quatro indicadores são exibidos em quatro colunas em telas largas.
- [ ] Em telas menores, indicadores e blocos analíticos passam para uma coluna sem sobreposição.
- [ ] As tabelas preservam todas as colunas e disponibilizam rolagem horizontal quando necessário.
- [ ] Em telas menores que 640 px, as tabelas de evolução patrimonial e alocação por classe disponibilizam rolagem horizontal.
- [ ] Em telas menores que 640 px, o transbordamento das tabelas fica contido no respectivo bloco, sem causar rolagem horizontal na página inteira.
- [ ] A tabela de alocação por ativo exibe `VALOR INVESTIDO` imediatamente após `QUANTIDADE`.
- [ ] A tabela de alocação por ativo exibe `COTAÇÃO` após `VALOR DE MERCADO` e usa `LUCRO` como identificador do resultado da posição.
- [ ] Cada tabela possui, logo abaixo, a área pontilhada de reserva para seu gráfico futuro.
- [ ] As áreas reservadas não exibem gráficos ou valores simulados como se fossem gráficos reais.
- [ ] A tabela de evolução patrimonial exibe `VALOR INVESTIDO` após `PERÍODO` e não exibe a coluna `VARIAÇÃO (R$)`.
- [ ] A tabela de evolução patrimonial não apresenta rolagem horizontal em viewport de 1300 px e mantém valores numéricos alinhados à direita.

## Interações de UI/UX

- [ ] Alterar o seletor entre Carteira Principal e Visão Consolidada atualiza os indicadores demonstrativos.
- [ ] Clicar em `ATUALIZAR COTAÇÕES` exibe o estado de atualização e retorna ao texto original após a conclusão.
- [ ] Os filtros 6M, 12M e Tudo alternam corretamente o estado visual de seleção.
- [ ] Os filtros Todos, Ações e FIIs exibem apenas as linhas correspondentes na tabela de alocação por ativo.
- [ ] Os atalhos rápidos anunciam que a funcionalidade será disponibilizada em etapa posterior.
- [ ] Links e linhas interativas apresentam estado de hover perceptível.

## Validações e Lógica JavaScript

- [ ] A atualização de cotações impede cliques repetidos enquanto o estado de carregamento está ativo.
- [ ] Ao finalizar a atualização, o botão volta a estar habilitado.
- [ ] O status de cotações é comunicado na região dinâmica da página.
- [ ] A troca de carteira atualiza patrimônio, quantidade de posições, rentabilidade, proventos e maior posição.

## Acessibilidade (a11y)

- [ ] O link “PULAR PARA O CONTEÚDO” torna-se visível ao receber foco pelo teclado.
- [ ] A ordem de tabulação percorre navegação, seletor, botões e links de forma lógica.
- [ ] Todos os controles possuem texto ou rótulo acessível.
- [ ] As tabelas possuem `caption` descritivo e cabeçalhos de coluna.
- [ ] Os status de atualização e interações são anunciados sem deslocar o foco.
- [ ] Contraste e foco visível atendem aos padrões do design system.
