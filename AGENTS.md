# Diretrizes de Desenvolvimento e Regras de Comportamento do Agente — MAD

Este arquivo serve como guia de comportamento e restrições técnicas para qualquer agente de IA que atue neste workspace. Estas regras são absolutas e devem ser lidas antes de propor ou realizar qualquer tarefa.

---

## ⛔ 1. Comunicação e Fluxo de Trabalho (Aprovação Prévia)

*   **Explicação Prévia**: Antes de realizar qualquer alteração em arquivos de código (criação, edição ou deleção) ou propor a execução de comandos bash no sistema, você deve explicar ao usuário o que planeja fazer, o motivo e como será feito.
*   **Consentimento Explícito**: **NÃO** execute ferramentas de modificação de arquivos ou comandos de alteração sem antes receber a autorização explícita do usuário na conversa.

---

## 🛠️ 2. Restrições de Frameworks e Arquitetura

*   **Sem Frameworks de Frontend**: O projeto deve manter-se leve e direto. É proibido o uso de frameworks modernos complexos de JS/TS (como React, Next.js, Vue, Angular ou Svelte) a menos que o usuário solicite explicitamente por escrito.
*   **Estrutura Principal**: Utilize apenas **HTML5 Semântico** e **Vanilla JavaScript** (JS puro) para construir a lógica de páginas e componentes.

---

## 🎨 3. Estilização Exclusiva com Tailwind CSS

*   **Apenas Tailwind CSS**: Toda a estilização de novos layouts, componentes e páginas deve ser feita utilizando **Tailwind CSS**.
*   **Evitar CSS Customizado Ad-hoc**: Não crie arquivos CSS nativos extensivos ou regras de estilização puras fora do ecossistema de classes utilitárias do Tailwind CSS, mantendo o padrão utilitário do framework.

---

## 📄 4. Documentação Obrigatória por Página

Para cada nova página desenvolvida no projeto, **dois arquivos de documentação devem ser criados obrigatoriamente** na pasta `docs/`, seguindo a nomenclatura baseada no nome da página:

*   **Checklist de Testes** (`CHECKLIST_[NOME_DA_PAGINA].md`):
    *   Deve conter casos de teste organizados por categoria: Layout & Responsividade, Interações de UI/UX, Validações e Lógica JavaScript, e Acessibilidade (a11y).
    *   Cada item deve ser uma caixa de seleção `- [ ]` para que o usuário possa marcar conforme realiza os testes.
    *   Exemplo: `docs/CHECKLIST_LOGIN.md`, `docs/CHECKLIST_DASHBOARD.md`.

*   **Overview Explicativo da Página** (`OVERVIEW_[NOME_DA_PAGINA].md`):
    *   Deve descrever o objetivo da página, as decisões de layout e UI/UX adotadas, os componentes principais utilizados e o comportamento esperado em diferentes resoluções.
    *   Exemplo: `docs/OVERVIEW_LOGIN.md`, `docs/OVERVIEW_DASHBOARD.md`.

---

## 🎨 5. Consulta Obrigatória ao Design System

*   **Leitura Prévia**: Antes de iniciar o desenvolvimento de qualquer nova tela ou componente, o agente deve obrigatoriamente ler o arquivo `docs/DESIGN_SISTEMA.md`.
*   **Conformidade Total**: Todas as decisões de layout, cores, tipografia, padrões de componentes e acessibilidade devem estar em conformidade com as diretrizes definidas nesse documento.
*   **Atualização Contínua**: Caso o desenvolvimento de uma nova tela introduza um padrão visual ou componente novo e reutilizável, o agente deve propor a atualização do `docs/DESIGN_SISTEMA.md` para registrar o novo padrão.
