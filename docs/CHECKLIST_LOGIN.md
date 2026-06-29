# Checklist de Testes da Tela de Login — MAD

Este checklist contém os roteiros de teste recomendados para validar a experiência visual (UI), comportamento interativo (UX) e validações técnicas da tela de login do sistema **MAD (Meus Ativos Digitais)**.

Você pode marcar as caixas de seleção `- [ ]` à medida que realiza os testes.

---

## 📱 1. Layout e Responsividade (UI)

- [ ] **Resolução Desktop (> 1200px)**:
  - [ ] Em larguras a partir de 1280 px, os painéis institucional e de login ocupam aproximadamente 50% da largura cada, sem vazio excessivo entre seus conteúdos.
  - [ ] Em larguras a partir de 1280 px, os blocos do painel institucional têm recuo esquerdo de 96 px e permanecem visualmente próximos do eixo central.
  - [ ] A imagem de fundo cobre toda a área esquerda sem distorção.
  - [ ] A lista de recursos é exibida em painel escuro translúcido, com borda discreta e desfoque de fundo; títulos, descrições e índices permanecem legíveis sobre qualquer região da imagem espacial.
  - [ ] A barra de telemetria inferior esquerda exibe os valores corretamente alinhados em painel escuro translúcido, com labels legíveis e contraste preservado sobre o fundo espacial.
  - [ ] Em desktop, os painéis de recursos e de índices possuem a mesma largura máxima e estão alinhados pela esquerda.
  - [ ] Em alturas reduzidas (por exemplo, 600 px), há espaço visual mínimo entre o painel de recursos e a barra de telemetria.
  - [ ] O cabeçalho do formulário exibe “MAD” e o texto de apoio “Acesse sua conta para acompanhar e gerenciar seus ativos.”.
- [ ] **Resolução Tablet (entre 768px e 1024px)**:
  - [ ] O layout diminui proporcionalmente mantendo a divisão vertical (50% / 50%).
  - [ ] Todos os textos continuam legíveis sem quebras de palavras inadequadas.
- [ ] **Resolução Mobile (< 900px)**:
  - [ ] A tela entra em modo coluna única (vertical).
  - [ ] O painel superior (foguete) fica compacto.
  - [ ] A lista de recursos (*features*) e a barra de telemetria inferior esquerda ficam ocultas.
  - [ ] O formulário de login ocupa a parte inferior e se ajusta à largura total da tela do aparelho.
  - [ ] O rodapé de copyright se ajusta centralizado na base.

---

## ⚡ 2. UX e Interações de Formulário

- [ ] **Efeito de Rótulos Flutuantes (Floating Labels)**:
  - [ ] Ao clicar nos campos "Endereço de E-mail" ou "Senha", o texto de label correspondente sobe suavemente e diminui de tamanho.
  - [ ] Ao digitar e clicar fora (perder o foco), o label permanece no topo.
  - [ ] Se o campo for limpo e perder o foco, o label retorna à sua posição inicial.
- [ ] **Borda de Foco Ativo**:
  - [ ] Ao focar em um campo, a barra branca de destaque surge da esquerda para a direita na borda inferior do campo.
- [ ] **Visualização de Senha**:
  - [ ] Ao digitar caracteres no campo de senha, eles aparecem como pontos protegidos.
  - [ ] Ao clicar no ícone de "olho", o texto da senha torna-se visível. O ícone muda para um "olho cortado".
  - [ ] Ao clicar novamente, a senha volta a ficar oculta e o ícone original retorna.
- [ ] **Estilo de Botões (Hover)**:
  - [ ] Passar o mouse sobre `ENTRAR`: O botão fica totalmente branco com texto preto.
  - [ ] A chamada “AINDA NÃO TEM ACESSO? CRIAR CONTA” é exibida centralizada abaixo do botão `ENTRAR`.
  - [ ] Passar o mouse sobre o checkbox `Manter conectado`: A cor do texto e a borda do quadrado mudam para um tom mais brilhante de cinza/branco.

---

## 🛠️ 3. Validações e Telemetria (Lógica Javascript)

- [ ] **Validação de E-mail Inválido**:
  - [ ] Deixe o e-mail em branco e tente enviar: O campo deve ficar vermelho e exibir a mensagem "Insira um e-mail válido".
  - [ ] Insira um e-mail sem `@` ou sem domínio (ex: `teste`, `teste@dominio`) e tente enviar: O erro de e-mail deve continuar ativo.
  - [ ] Corrija digitando um e-mail válido: A marcação vermelha e a mensagem de erro devem sumir no momento da digitação.
- [ ] **Validação de Senha Curta**:
  - [ ] Deixe a senha em branco e envie: O campo fica vermelho e exibe "Sua senha deve conter pelo menos 6 caracteres".
  - [ ] Digite uma senha com menos de 6 caracteres (ex: `123`) e envie: O erro de senha deve continuar ativo.
  - [ ] Digite 6 caracteres ou mais: O erro deve sumir instantaneamente ao atingir o tamanho correto.
- [ ] **Animação do Console de Telemetria**:
  - [ ] Após enviar um login válido:
    - [ ] Os campos de entrada e botões são desabilitados.
    - [ ] O botão principal exibe um ícone giratório de carregamento (*spinner*).
    - [ ] O painel `MAD INTEGRATION CONSOLE` surge abaixo dos botões.
    - [ ] Mensagens de conexão de dados aparecem em sequência (handshake, verificação de chave, sincronização de Ações e FIIs da B3).
    - [ ] O console deve rolar automaticamente para baixo conforme novas linhas surgem.
    - [ ] No final, um `alert` do navegador confirma o acesso nominal.
    - [ ] Fechar o alerta limpa o estado de carregamento do formulário e esconde o console.
- [ ] **Atualização de Índices de Mercado no Rodapé**:
  - [ ] Observe a barra inferior esquerda contendo IBOVESPA, IFIX e DÓLAR: os índices devem sofrer pequenas variações simuladas a cada 4 segundos.
  - [ ] Quando o índice tiver uma variação positiva, a porcentagem correspondente deve exibir um sinal `+` e ficar verde com brilho leve.
  - [ ] Quando o índice tiver uma variação negativa, a porcentagem correspondente deve exibir um sinal `-` e ficar vermelha com brilho leve.

---

## ♿ 4. Acessibilidade (a11y)

- [ ] **Navegação por Teclado**:
  - [ ] Pressionar `Tab` sucessivamente deve navegar na seguinte ordem lógica:
    1. Campo de E-mail
    2. Campo de Senha
    3. Botão de Mostrar/Esconder Senha
    4. Checkbox "Manter conectado"
    5. Link "RECUPERAR SENHA"
    6. Botão "Conectar Carteira"
    7. Botão "Iniciar Demonstração Guest"
  - [ ] Foco visual (outline ou barra de destaque) é claramente visível em todos os elementos navegados.
  - [ ] Pressionar `Espaço` ou `Enter` quando o foco está no Checkbox deve marcar/desmarcar a caixa.
  - [ ] Pressionar `Enter` nos botões deve acionar as funções.
- [ ] **Leitor de Tela**:
  - [ ] Inspecionar o código e verificar se o botão do olho possui `aria-label` dinâmico ("Mostrar senha" / "Esconder senha") atualizado pelo Script.
  - [ ] Verificar se o console possui `aria-live="polite"` para anúncio de logs sem interrupção de foco.
