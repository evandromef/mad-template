# Design System — MAD (Meus Ativos Digitais)

Este documento centraliza todas as diretrizes de design visual, identidade estética e padrões técnicos que se aplicam a **todo o projeto MAD**, independentemente da página ou funcionalidade desenvolvida. Toda nova tela deve seguir as definições aqui estabelecidas.

---

## 🌌 1. Conceito e Estética Visual

O MAD adota uma estética industrial de **"alta tecnologia minimalista"**, inspirada diretamente na identidade visual da [SpaceX.com](https://www.spacex.com). Os princípios fundamentais são:

*   **Modo escuro absoluto**: Fundo predominantemente preto ou próximo do preto, sem tons de cinza médio como base de layout.
*   **Linhas extremamente finas**: Bordas e divisores de `1px` com opacidade baixa (`rgba(255,255,255,0.12)`), criando separação sem peso visual.
*   **Tipografia técnica**: Fontes de inspiração espacial/técnica com `letter-spacing` alargado e uso predominante de caixa alta nos títulos e labels.
*   **Contraste direto**: Elementos de ação e destaque em branco puro sobre fundo preto, sem gradientes intermediários nos componentes principais.
*   **Imagens espaciais e cinematográficas**: Uso de fotografias de alta qualidade com sobreposição de overlay escuro, garantindo legibilidade do texto em cima da imagem.

---

## 🎨 2. Paleta de Cores (Design Tokens)

Todos os tokens de cor estão configurados no bloco `tailwind.config` do `index.html` e devem ser utilizados em todo o projeto via classes utilitárias do Tailwind CSS.

| Token                | Valor                          | Uso                                                         |
|----------------------|--------------------------------|-------------------------------------------------------------|
| `bg-primary`         | `#000000`                      | Fundo principal das páginas e painéis escuros               |
| `bg-secondary`       | `#08080a`                      | Fundo de painéis secundários e formulários                  |
| `text-white`         | `#ffffff`                      | Textos principais, bordas ativas e elementos de destaque    |
| `text-muted`         | `#8e8e93`                      | Textos secundários, labels inativos e descrições            |
| `text-dim`           | `#48484a`                      | Textos terciários, hints, separadores e rodapés             |
| `border-color`       | `rgba(255, 255, 255, 0.12)`    | Bordas finas de divisão e contorno de componentes           |
| `border-hover`       | `rgba(255, 255, 255, 0.35)`    | Bordas em estado de hover em elementos interativos          |
| `accent-green`       | `#34c759`                      | Variações positivas de mercado, status de sucesso           |
| `accent-red`         | `#ff453a`                      | Variações negativas de mercado, erros de validação          |

---

## 🔤 3. Tipografia

Todas as fontes são carregadas via **Google Fonts** e configuradas no `tailwind.config` com os aliases `font-heading`, `font-body` e `font-mono`.

| Alias         | Família              | Uso                                                        |
|---------------|----------------------|------------------------------------------------------------|
| `font-heading` | **Space Grotesk**   | Títulos, subtítulos, labels, botões e navegação            |
| `font-body`    | **Inter**           | Parágrafos, descrições e textos corridos                   |
| `font-mono`    | **JetBrains Mono**  | Dados numéricos, índices financeiros e consoles de log     |

### Padrões de Escrita
*   **Títulos e labels**: sempre em **CAIXA ALTA** com `tracking-widest` ou `tracking-[0.15em+]`.
*   **Descrições**: capitalização normal com `font-light` e `leading-relaxed`.
*   **Dados numéricos**: sempre em `font-mono` para alinhamento preciso de colunas e dígitos.

---

## 🧩 4. Padrões de Componentes

### Botão Primário
*   Fundo transparente com borda branca de `1px`.
*   Ao passar o mouse (*hover*): fundo inverte para branco e texto para preto (`bg-primary`).
*   Tipografia: `font-heading`, caixa alta, `tracking-[0.16em]`, `text-xs`.

### Botão Secundário
*   Fundo `bg-white/2` com borda `border-color` (quase invisível).
*   Ao passar o mouse: borda sobe para branca, fundo para `bg-white/8`, texto clareia.

### Campos de Input
*   Sem borda perimetral — apenas **borda inferior de `1px`** (`border-b border-border-color`).
*   Foco: borda inferior muda para branca e uma barra desliza da esquerda para a direita.
*   Rótulos flutuantes (Floating Labels) via seletor `peer` do Tailwind.
*   Fundo sempre transparente (`bg-transparent`).

### Divisores e Bordas
*   Sempre `1px solid` com cor `border-color` (`rgba(255,255,255,0.12)`).
*   Nunca usar bordas espessas ou coloridas como divisores estruturais.

---

## ⚙️ 5. Stack Técnica

*   **Markup**: HTML5 Semântico.
*   **Lógica**: Vanilla JavaScript (sem frameworks de frontend).
*   **Estilização**: Tailwind CSS via CDN Play.
*   **Animações**: `@keyframes` declaradas em bloco `<style>` no `<head>` do HTML quando não suportadas nativamente pelo Tailwind.
*   **Fontes**: Google Fonts (Space Grotesk, Inter, JetBrains Mono).

---

## ♿ 6. Padrões de Acessibilidade (a11y)

Todas as páginas do projeto devem seguir os seguintes requisitos mínimos de acessibilidade:

*   **Contraste de Cores**: Texto branco sobre fundo escuro garantindo ratio mínimo de 4.5:1 (WCAG AA).
*   **HTML Semântico**: Uso correto de `<main>`, `<section>`, `<header>`, `<footer>`, `<nav>`, `<ul>`, `<form>`, `<label>` etc.
*   **Atributos ARIA**:
    *   `aria-label` em botões de ícone sem texto visível.
    *   `aria-live="polite"` em regiões de conteúdo dinâmico (consoles, alertas, loaders).
    *   `aria-hidden="true"` em elementos puramente decorativos.
*   **Navegação por Teclado**: Todos os elementos interativos (botões, inputs, links, checkboxes) devem ser acessíveis via `Tab` com foco visualmente claro.
*   **Labels de Formulário**: Todo campo de input deve ter um `<label>` associado via `for`/`id`.
