/**
 * MAD (Meus Ativos Digitais) - SpaceX Inspired Login System Controller
 * Handles form validation, password toggles, and the telemetry console sequence.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Primary DOM Elements
  const loginForm = document.getElementById('login-form');
  const emailInput = document.getElementById('email-address');
  const passwordInput = document.getElementById('password-field');
  const btnTogglePassword = document.getElementById('btn-toggle-password');
  const submitBtn = document.getElementById('submit-login-btn');
  const terminalConsole = document.getElementById('terminal-console');
  const terminalOutput = document.getElementById('terminal-output');
  const ibovespaVal = document.getElementById('ibovespa-val');
  const ifixVal = document.getElementById('ifix-val');
  const dolarVal = document.getElementById('dolar-val');

  // Input states management: clear error when typing starts
  emailInput.addEventListener('input', () => {
    emailInput.closest('.input-field-group').classList.remove('has-error');
  });

  passwordInput.addEventListener('input', () => {
    passwordInput.closest('.input-field-group').classList.remove('has-error');
  });

  // Password Visibility Toggle Logic
  btnTogglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    btnTogglePassword.classList.toggle('is-visible');

    if (isPassword) {
      // Toggle to Eye-Off SVG icon
      btnTogglePassword.setAttribute('aria-label', 'Esconder senha');
      btnTogglePassword.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="eye-icon">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      `;
    } else {
      // Toggle to Eye SVG icon
      btnTogglePassword.setAttribute('aria-label', 'Mostrar senha');
      btnTogglePassword.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="eye-icon">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      `;
    }
  });

  // Live Market Indices Mock Simulator
  let mockIbovespa = 119532;
  let mockIfix = 3382;
  let mockDolar = 5.42;

  setInterval(() => {
    // Ibovespa variation (+/- 15 pts)
    if (ibovespaVal) {
      const variation = Math.floor(Math.random() * 31) - 15;
      mockIbovespa += variation;
      const pct = ((variation / 119532) * 100).toFixed(2);
      const sign = variation >= 0 ? '+' : '';
      const colorClass = variation >= 0 ? 'text-accent-green text-glow-green' : 'text-accent-red text-glow-red';
      
      ibovespaVal.className = `font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 ${colorClass}`;
      ibovespaVal.innerHTML = `${mockIbovespa.toLocaleString('pt-BR')} <span class="text-[9px] font-heading font-medium ml-1.5 opacity-85 percent">${sign}${pct}%</span>`;
    }

    // Ifix variation (+/- 1 pt)
    if (ifixVal) {
      const variation = Math.floor(Math.random() * 3) - 1;
      mockIfix += variation;
      const pct = ((variation / 3382) * 100).toFixed(2);
      const sign = variation >= 0 ? '+' : '';
      const colorClass = variation >= 0 ? 'text-accent-green text-glow-green' : 'text-accent-red text-glow-red';
      
      ifixVal.className = `font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 ${colorClass}`;
      ifixVal.innerHTML = `${mockIfix.toLocaleString('pt-BR')} <span class="text-[9px] font-heading font-medium ml-1.5 opacity-85 percent">${sign}${pct}%</span>`;
    }

    // Dolar variation (+/- R$ 0.01)
    if (dolarVal) {
      const variation = (Math.random() * 0.02) - 0.01;
      mockDolar += variation;
      const pct = ((variation / 5.42) * 100).toFixed(2);
      const sign = variation >= 0 ? '+' : '';
      const colorClass = variation >= 0 ? 'text-accent-green text-glow-green' : 'text-accent-red text-glow-red';
      
      dolarVal.className = `font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 ${colorClass}`;
      dolarVal.innerHTML = `R$ ${mockDolar.toFixed(2).replace('.', ',')} <span class="text-[9px] font-heading font-medium ml-1.5 opacity-85 percent">${sign}${pct}%</span>`;
    }
  }, 4000);

  // Email Validation Utility
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Login Submit Sequence (with telemetry terminal visualization)
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    let hasValidationError = false;

    // Check email criteria
    if (emailValue === '' || !validateEmail(emailValue)) {
      emailInput.closest('.input-field-group').classList.add('has-error');
      hasValidationError = true;
    }

    // Check password criteria
    if (passwordValue === '' || passwordValue.length < 6) {
      passwordInput.closest('.input-field-group').classList.add('has-error');
      hasValidationError = true;
    }

    if (hasValidationError) {
      return;
    }

    // Lock screen elements & enable loaders
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    emailInput.disabled = true;
    passwordInput.disabled = true;
    btnTogglePassword.disabled = true;

    // Open terminal console log
    terminalConsole.classList.remove('hidden');
    terminalOutput.textContent = '';

    // Array of sequential telemetry simulation steps
    const simulationSteps = [
      { message: '> CONECTANDO AO SERVIDOR DE SEGURANÇA ORBITAL MAD...', time: 200 },
      { message: '> PERMISSÃO CRIPTOGRÁFICA REQUERIDA. HANDSHAKE INICIADO...', time: 650 },
      { message: '> TLS 1.3 ESTABELECIDO COM SUCESSO. ALGORITMO: AES-GCM-256', time: 1100 },
      { message: '> VERIFICANDO CHAVE DE ASSINATURA DO USUÁRIO...', time: 1600 },
      { message: '> AUTENTICAÇÃO CONFIRMADA. DADOS DE ACESSO DEVOLVIDOS.', time: 2050 },
      { message: '> CONSULTANDO ÍNDICE DE ATIVOS INTEGRADOS (B3 API SYNC)...', time: 2500 },
      { message: '  - [AÇÕES] VALE3, PETR4, ITUB4, WEGE3 CARREGADOS...', time: 2850 },
      { message: '  - [FIIS ] HGLG11, KNRI11, MXRF11, XPML11 CARREGADOS...', time: 3150 },
      { message: '> CONSOLIDAÇÃO DE DADOS FINALIZADA. RENDIMENTO TOTALIZADO CONECTADO.', time: 3600 },
      { message: '> REDIRECIONANDO PARA A CENTRAL DE CONTROLE DO PORTFÓLIO...', time: 4000 },
      { message: '\n[STATUS: ACESSO NOMINAL AUTORIZADO]', time: 4400 }
    ];

    simulationSteps.forEach((step) => {
      setTimeout(() => {
        terminalOutput.textContent += step.message + '\n';
        // Auto-scroll output container
        terminalOutput.scrollTop = terminalOutput.scrollHeight;

        // Terminal animation finished logic
        if (step.message.includes('[STATUS: ACESSO NOMINAL AUTORIZADO]')) {
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 800);
        }
      }, step.time);
    });
  });
});
