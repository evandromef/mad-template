### 4.1 Funcionalidades Incluídas no MVP

#### F00 — Gestão de Carteiras

- O usuário pode criar, editar e excluir múltiplas carteiras (ex: "Carteira Principal", "Carteira Aposentadoria")
- Cada operação, posição e provento é vinculado a uma carteira específica
- Visão consolidada opcional somando todas as carteiras do usuário
- Seletor de carteira disponível em todas as telas principais

#### F01 — Cadastro de Ativos

- Cadastro manual de Ações (ticker, nome da empresa, setor, segmento)
- Cadastro manual de FIIs (ticker, nome do fundo, tipo de fundo, segmento)
- Busca de ativos por ticker
- Edição e desativação de ativos cadastrados

#### F02 — Registro de Operações

- Lançamento de operações de **Compra** e **Venda**
- Campos: data, ativo, quantidade, valor total da operação (já incluindo taxas/corretagem), preço unitário (opcional, apenas informativo), taxas (opcional, apenas informativo)
- Histórico completo de operações por ativo
- Edição e exclusão de operações (com recalculo automático do Custo Total)

#### F03 — Eventos Corporativos

- Registro manual de **Splits e Grupamentos**: ativo, data, proporção, nova quantidade, descrição (opcional)
- Registro manual de **Bonificações**: ativo, data, quantidade recebida, descrição (opcional)
- Em ambos os casos, apenas a quantidade do ativo é ajustada; o Custo Total permanece inalterado
- Histórico de eventos corporativos por ativo, separado do histórico de operações
- Edição e exclusão de eventos (com recalculo automático da quantidade)

#### F04 — Carteira e Posição Atual

- Visão consolidada da carteira com posição atual por ativo
- Cálculo automático do **Custo Total** de cada ativo
- Exibição de quantidade atual, Custo Total, valor de mercado e P&L (Lucro/Prejuízo)
- Separação de carteira em Ações e FIIs
- Indicador de percentual de alocação por ativo e por classe
- Tela de detalhe do ativo, exibindo: quantidade atual, Custo Total, valor de mercado atual, P&L não realizado, histórico de operações (compra/venda), histórico de eventos corporativos (splits, grupamentos, bonificações) e histórico de proventos/rendimentos recebidos
- A tela de detalhe do ativo deve permitir o acesso direto a todas as funções relacionadas ao ativo: registrar operação de compra/venda, registrar evento corporativo (split, grupamento, bonificação) e registrar provento
- Área de comentários/notas livres por ativo, onde o usuário pode inserir, editar e visualizar anotações pessoais (ex: teses de investimento, observações, lembretes)

#### F05 — Controle de Proventos

- Registro manual de proventos recebidos por ativo (data, tipo, valor por cota/ação)
- Tipos de proventos: Dividendo, Juros sobre Capital Próprio (JCP), Rendimento (FII), Amortização
- Histórico de proventos por ativo e consolidado
- Cálculo de total de proventos recebidos no período (mensal, trimestral, anual)

#### F06 — Dashboard Analítico

- Resumo do patrimônio total (Ações + FIIs)
- Distribuição da carteira em gráfico (pizza/donut) por ativo e por classe
- Evolução do patrimônio ao longo do tempo (gráfico de linha)
- Resumo de proventos recebidos por mês (gráfico de barras)
- Indicadores: rentabilidade total e maior posição

## 5. Requisitos Funcionais Detalhados

### 5.1 Módulo de Carteiras

| ID | Requisito |
|----|-----------|
| RF-C01 | O sistema deve permitir que o usuário crie múltiplas carteiras com nome e descrição |
| RF-C02 | O sistema deve permitir editar e excluir carteiras (exclusão exige confirmação se houver operações vinculadas) |
| RF-C03 | Toda operação, posição e provento deve estar vinculado a uma carteira específica |
| RF-C04 | O sistema deve permitir alternar entre carteiras por meio de um seletor disponível nas telas principais |
| RF-C05 | O sistema deve exibir uma visão consolidada somando o patrimônio de todas as carteiras do usuário |
| RF-C06 | O sistema deve impedir a exclusão da última carteira do usuário (deve haver ao menos uma) |

### 5.2 Módulo de Ações

| ID | Requisito |
|----|-----------|
| RF-A01 | O sistema deve permitir cadastrar uma ação com: ticker, nome, setor, segmento B3 |
| RF-A02 | O sistema deve impedir cadastro duplicado de ticker |
| RF-A02b | O sistema deve validar o ticker informado contra a API externa de cotações, confirmando que se trata de uma ação válida e ativa na B3 antes de permitir o cadastro |
| RF-A03 | O sistema deve permitir registrar operação de compra com: data, quantidade e valor total da operação (já incluindo taxas/corretagem). Os campos de preço unitário e taxas são opcionais e têm caráter apenas informativo |
| RF-A04 | O sistema deve calcular o Custo Total do ativo somando o valor total informado em cada compra |
| RF-A05 | O sistema deve recalcular o Custo Total ao registrar uma venda, conforme a fórmula: Novo Custo Total = Custo Total Atual − ((Custo Total Atual ÷ Qtd Atual) × Qtd Vendida) |
| RF-A06 | O sistema deve exibir o P&L não realizado: (Quantidade Atual × Cotação Atual) − Custo Total |
| RF-A07 | O sistema deve exibir o Custo Total atual de cada ativo na visão da carteira |

### 5.3 Módulo de Eventos Corporativos

| ID | Requisito |
|----|-----------|
| RF-E01 | O sistema deve permitir registrar manualmente eventos de Split/Grupamento com: ativo, data, proporção, nova quantidade, descrição (opcional) |
| RF-E02 | O sistema deve permitir registrar manualmente eventos de Bonificação com: ativo, data, quantidade recebida, descrição (opcional) |
| RF-E03 | Ao registrar um evento de Split/Grupamento, o sistema deve ajustar apenas a quantidade do ativo, mantendo o Custo Total inalterado |
| RF-E04 | Ao registrar uma Bonificação, o sistema deve incrementar a quantidade do ativo pela quantidade recebida, mantendo o Custo Total inalterado |
| RF-E05 | O sistema deve exibir o histórico de eventos corporativos por ativo, separado do histórico de operações de compra/venda |
| RF-E06 | O sistema deve permitir editar e excluir eventos corporativos, recalculando automaticamente a quantidade do ativo |

### 5.4 Módulo de FIIs

| ID | Requisito |
|----|-----------|
| RF-F01 | O sistema deve permitir cadastrar um FII com: ticker, nome, tipo (Tijolo, Papel, Híbrido, FOF), segmento |
| RF-F01b | O sistema deve validar o ticker informado contra a API externa de cotações, confirmando que se trata de um FII válido e ativo antes de permitir o cadastro |
| RF-F02 | O sistema deve permitir registrar compra e venda de cotas com os mesmos campos das ações |
| RF-F03 | O sistema deve calcular o Custo Total de cada FII, seguindo as mesmas regras do módulo de Ações |
| RF-F04 | O sistema deve aplicar o módulo de Eventos Corporativos (RF-E01 a RF-E06) também a FIIs, para registro de amortizações de cotas, desdobramentos e grupamentos |

### 5.5 Módulo de Proventos

| ID | Requisito |
|----|-----------|
| RF-P01 | O sistema deve permitir registrar proventos com: ativo, tipo, data, valor total recebido, valor por ação/cota (campo opcional) |
| RF-P02 | O sistema não deve calcular o valor total recebido; o valor deve ser informado manualmente pelo usuário |
| RF-P03 | O sistema deve exibir histórico de proventos por ativo e consolidado |
| RF-P04 | O sistema deve permitir filtrar proventos por período |
| RF-P05 | O sistema deve somar o total recebido em proventos no mês, trimestre e ano |

### 5.6 Módulo de Cotações (Integração API)

| ID | Requisito |
|----|-----------|
| RF-Q01 | O sistema deve consultar uma API externa de cotações para obter o preço atual de cada ativo cadastrado |
| RF-Q02 | O sistema deve atualizar as cotações automaticamente em rotina diária (ex: após o fechamento do mercado) |
| RF-Q03 | O sistema deve permitir atualização manual de cotações sob demanda ("Atualizar agora") |
| RF-Q04 | O sistema deve manter apenas a cotação diária mais recente de cada ativo (sobrescrita a cada atualização) e armazenar um snapshot mensal histórico para alimentar o gráfico de evolução do patrimônio |
| RF-Q05 | O sistema deve exibir um indicador visual quando a cotação exibida estiver desatualizada (falha na API) |
| RF-Q06 | O sistema deve recalcular o P&L não realizado de todos os ativos sempre que novas cotações forem obtidas |

### 5.7 Módulo de Dashboard

| ID | Requisito |
|----|-----------|
| RF-D01 | O sistema deve exibir o patrimônio total da carteira na tela principal |
| RF-D02 | O sistema deve exibir a alocação por ativo em gráfico percentual |
| RF-D03 | O sistema deve exibir a alocação por classe (Ações vs FIIs) |
| RF-D04 | O sistema deve exibir um gráfico de evolução do patrimônio com base nos snapshots mensais históricos de cotação |
| RF-D05 | O sistema deve exibir um resumo mensal de proventos recebidos |
| RF-D06 | O sistema deve permitir alternar a visualização do dashboard entre carteira individual e visão consolidada |

### 5.8 Módulo de Detalhe do Ativo

| ID | Requisito |
|----|-----------|
| RF-DET01 | O sistema deve exibir uma tela de detalhe por ativo com: quantidade atual, Custo Total, valor de mercado atual e P&L não realizado |
| RF-DET02 | A tela de detalhe deve exibir o histórico de operações (compra/venda) do ativo |
| RF-DET03 | A tela de detalhe deve exibir o histórico de eventos corporativos (splits, grupamentos e bonificações) do ativo |
| RF-DET04 | A tela de detalhe deve exibir o histórico de proventos/rendimentos recebidos do ativo |
| RF-DET05 | A tela de detalhe deve exibir uma área de comentários/notas livres, permitindo ao usuário inserir, editar, excluir e visualizar anotações pessoais sobre o ativo |
| RF-DET06 | A tela de detalhe deve disponibilizar atalhos para todas as funções relacionadas ao ativo: registrar operação de compra/venda, registrar evento corporativo e registrar provento |

---

## 8. Fluxos Principais

### 8.1 Fluxo: Cadastrar Ativo

1. Usuário acessa "Ativos" → "Novo Ativo"
2. Informa o ticker do ativo (ação ou FII)
3. Sistema consulta a API externa de cotações para validar o ticker
4. Se o ticker for válido, sistema preenche automaticamente nome, tipo e segmento (quando disponível na API) e permite o usuário ajustar
5. Se o ticker for inválido ou não encontrado, sistema exibe mensagem de erro e impede o cadastro
6. Usuário confirma o cadastro

### 8.2 Fluxo: Registrar Compra de Ativo

1. Usuário acessa "Operações" → "Nova Operação"
2. Seleciona o tipo: Compra
3. Busca o ativo pelo ticker
4. Informa: data, quantidade, valor total da operação (já incluindo taxas/corretagem) e, opcionalmente, o preço unitário e as taxas (apenas informativos)
5. Confirma a operação
6. Sistema atualiza o Custo Total e a posição
7. Dashboard reflete a nova posição

### 8.3 Fluxo: Registrar Evento Corporativo

1. Usuário acessa "Eventos Corporativos" → "Novo Evento"
2. Seleciona o ativo e o tipo de evento: Split/Grupamento ou Bonificação
3. Para Split/Grupamento: informa data, proporção, nova quantidade e descrição (opcional)
4. Para Bonificação: informa data, quantidade recebida e descrição (opcional)
5. Confirma o registro
6. Sistema ajusta a quantidade do ativo conforme informado, mantendo o Custo Total inalterado
7. Evento aparece no histórico de eventos corporativos do ativo

### 8.4 Fluxo: Registrar Provento

1. Usuário acessa "Proventos" → "Novo Provento"
2. Seleciona o ativo e o tipo de provento
3. Informa: data, valor total recebido e, opcionalmente, o valor por ação/cota
4. Confirma o registro
5. Provento aparece no histórico e é somado aos totais do período

### 8.5 Fluxo: Visualizar Dashboard

1. Usuário acessa a tela inicial (Dashboard)
2. Sistema exibe: patrimônio total, alocação, evolução, proventos do mês
3. Usuário pode filtrar por período ou tipo de ativo
4. Usuário pode clicar em um ativo para ver o detalhe de posição e histórico

### 8.6 Fluxo: Visualizar Detalhe do Ativo

1. Usuário acessa "Carteira" e seleciona um ativo
2. Sistema exibe: quantidade atual, Custo Total, valor de mercado atual e P&L não realizado
3. Sistema exibe o histórico de operações (compra/venda) do ativo
4. Sistema exibe o histórico de eventos corporativos (splits, grupamentos, bonificações) do ativo
5. Sistema exibe o histórico de proventos/rendimentos recebidos do ativo
6. Usuário pode visualizar, inserir, editar ou excluir comentários/notas pessoais sobre o ativo
7. Usuário pode acionar diretamente da tela: registrar nova operação de compra/venda, registrar evento corporativo ou registrar provento

---

## 9. Arquitetura de Dados (Modelo Conceitual)

### Entidades Principais

```
Carteira
├── id
├── usuario_id → Usuario
├── nome
├── descricao
└── data_criacao

Ativo
├── id
├── ticker (único)
├── nome
├── tipo (ACAO | FII)
├── setor / segmento
└── ativo (boolean)

Operacao
├── id
├── carteira_id → Carteira
├── ativo_id → Ativo
├── tipo (COMPRA | VENDA)
├── data
├── quantidade
├── valor_total
├── preco_unitario (opcional, apenas informativo)
├── taxas (opcional, apenas informativo)
└── comentario (opcional)

EventoCorporativo
├── id
├── carteira_id → Carteira
├── ativo_id → Ativo
├── tipo (SPLIT | GRUPAMENTO | BONIFICACAO)
├── data
├── proporcao (aplicável a SPLIT/GRUPAMENTO)
├── nova_quantidade (aplicável a SPLIT/GRUPAMENTO)
├── quantidade_recebida (aplicável a BONIFICACAO)
└── descricao (opcional)

Posicao (calculada / materializada)
├── carteira_id → Carteira
├── ativo_id → Ativo
├── quantidade_atual
├── custo_total
└── data_atualizacao

Provento
├── id
├── carteira_id → Carteira
├── ativo_id → Ativo
├── tipo (DIVIDENDO | JCP | RENDIMENTO | AMORTIZACAO)
├── data
├── valor_total
├── valor_por_unidade (opcional)
└── comentario (opcional)

CotacaoAtual (integrada via API, sobrescrita diariamente)
├── ativo_id → Ativo (chave única)
├── data_atualizacao
├── preco
└── fonte (origem da API)

CotacaoMensal (histórico, snapshot mensal)
├── id
├── ativo_id → Ativo
├── ano_mes (ex: 2026-06)
├── preco
└── fonte (origem da API)

ComentarioAtivo
├── id
├── carteira_id → Carteira
├── ativo_id → Ativo
├── texto
├── data_criacao
└── data_atualizacao
```

---