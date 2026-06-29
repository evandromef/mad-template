# Overview — Página de Login (index.html)

Este documento descreve as decisões de layout, UX e comportamento específicos da **tela de login do MAD**. Para diretrizes globais de design (paleta de cores, tipografia, componentes e acessibilidade), consulte o arquivo [DESIGN_SISTEMA.md](./DESIGN_SISTEMA.md).

---

## 🎯 1. Objetivo da Página

Ser o ponto de entrada do sistema MAD, autenticando o usuário com e-mail e senha. Além da função de acesso, a página comunica ao visitante o propósito do produto — centralização e controle de Ações e FIIs — por meio de uma apresentação institucional imersiva no painel esquerdo.

---

## 📐 2. Estrutura de Layout

A página utiliza um layout de **Tela Dividida (Split Screen)** horizontal:

```
+------------------------------------------+-----------------------+
|                                          |                       |
|           PAINEL INSTITUCIONAL           |    PAINEL DE LOGIN    |
|                 (58%)                    |         (42%)         |
|                                          |                       |
|   - Fundo espacial (Via Láctea + Terra)  |   - Link Solicitar    |
|   - Logo MAD                             |     Conta             |
|   - Subtítulo do produto                 |   - Formulário de     |
|   - Lista de 3 recursos do sistema       |     E-mail e Senha    |
|   - Índices de mercado (rodapé)          |   - Console de Log    |
|                                          |   - Rodapé legal      |
+------------------------------------------+-----------------------+
```

### 📱 Comportamento Responsivo (Breakpoints)

*   **Desktop Expandido (>= 1280px)**: Proporção 50% / 50%, reduzindo o espaço vazio entre o conteúdo institucional e o formulário. O painel institucional usa recuo esquerdo de 96 px para aproximar seus blocos do eixo central. Painel esquerdo exibe lista de recursos e índices de mercado.
*   **Desktop Padrão (900px a 1279px)**: Proporção 58% / 42%. Conteúdo mantido integralmente.
*   **Mobile e Tablet (< 900px)**:
    *   Layout muda para **coluna única** (painel esquerdo no topo, login abaixo).
    *   O painel esquerdo compacta para `min-h-[40vh]` como banner de marca.
    *   A lista de recursos e os índices de mercado ficam **ocultos** (`hidden lg:block`) para priorizar o formulário de acesso.

---

## ⚡ 3. Decisões de UX e Micro-interações

### A. Rótulos Flutuantes (Floating Labels)
*   Os campos de e-mail e senha utilizam o padrão de *Floating Labels* via seletor `peer` do Tailwind CSS.
*   O rótulo inicia posicionado dentro do campo e desliza para cima ao focar ou preencher, garantindo que o usuário sempre saiba qual campo está editando.

### B. Botão Principal — Inversão de Cores no Hover
*   O botão `ENTRAR` inicia com fundo transparente e borda branca.
*   Ao passar o mouse, o fundo inverte para branco e o texto para preto — resposta visual imediata e direta, sem transições longas.

### C. Console de Telemetria de Login
*   Ao submeter o formulário com credenciais válidas, o formulário é desabilitado e um console de log é exibido abaixo dos botões.
*   O console simula sequencialmente: handshake TLS, autenticação, e sincronização de ativos da B3 (Ações e FIIs).
*   Objetivo: transformar a espera de autenticação em uma micro-experiência imersiva e coerente com a proposta financeira do sistema.

### D. Índices de Mercado no Rodapé Esquerdo
*   IBOVESPA, IFIX e DÓLAR são exibidos com valores simulados que oscilam a cada 4 segundos.
*   Variações positivas ficam em verde (`accent-green`) e negativas em vermelho (`accent-red`), reforçando a identidade financeira já na tela inicial.

---

## 🗂️ 4. Componentes Utilizados

| Componente            | Localização no HTML                  | Notas                                      |
|-----------------------|--------------------------------------|--------------------------------------------|
| Logo MAD              | `<header>` dentro do painel esquerdo | Texto puro “MAD”, sem imagem/SVG ou sufixo complementar |
| Imagem de fundo       | `div.panel-background`               | `spacex_launch_bg.jpg` com overlay escuro  |
| Lista de recursos     | `<ul>` com 3 `<li>` em painel translúcido | Painel `bg-black/70` com desfoque, borda e sombra garante contraste sobre a imagem; itens sem numeração e ocultos em mobile (`hidden lg:block`) |
| Índices de mercado    | `<footer>` do painel esquerdo        | Atualização dinâmica via `script.js`, em painel translúcido com desfoque, borda e sombra; limitado a `580px` para alinhar com a lista de recursos |
| Formulário de login   | `<form id="login-form">`             | Validação client-side em Vanilla JS        |
| Cabeçalho do acesso   | Título e descrição acima do formulário | Exibe “MAD” e orienta o acesso à conta para acompanhamento e gestão de ativos |
| Botão de envio        | `<button id="submit-login-btn">`     | Ação primária com o texto “ENTRAR”        |
| Criação de conta      | `<a id="register-link">` abaixo do botão de envio | Ação secundária “CRIAR CONTA” para novos usuários |
| Toggle de senha       | `<button id="btn-toggle-password">`  | Alterna ícone e tipo do input              |
| Console de log        | `<div id="terminal-console">`        | Oculto por padrão, exibido no submit       |
