document.addEventListener('DOMContentLoaded', () => {
  const feedback = document.getElementById('action-feedback');
  const quoteStatus = document.getElementById('quote-status');
  const refreshButton = document.getElementById('refresh-quotes');
  const portfolioSelect = document.getElementById('portfolio-select');
  const mobileScrollableTables = Array.from(document.querySelectorAll('table')).filter((table) => {
    const caption = table.querySelector('caption');
    return caption && ['Evolução do patrimônio nos últimos seis meses', 'Alocação da carteira por classe de ativo'].includes(caption.textContent);
  });

  const portfolioData = {
    principal: {
      patrimony: 'R$ 186.540,72', positions: '8 POSIÇÕES ATIVAS', return: '+R$ 24.892,18',
      returnRate: '+15,40%', income: 'R$ 1.248,36', largest: 'VALE3', largestDetail: '18,65% DA CARTEIRA'
    },
    consolidada: {
      patrimony: 'R$ 254.918,40', positions: '13 POSIÇÕES ATIVAS', return: '+R$ 37.426,83',
      returnRate: '+17,20%', income: 'R$ 1.864,20', largest: 'ITUB4', largestDetail: '16,24% DA CARTEIRA'
    }
  };

  function announce(message) {
    feedback.textContent = message;
  }

  function updateMobileTableWidth() {
    const requiresHorizontalScroll = window.matchMedia('(max-width: 639px)').matches;
    mobileScrollableTables.forEach((table) => {
      table.classList.toggle('min-w-[680px]', requiresHorizontalScroll);
    });
  }

  updateMobileTableWidth();
  window.addEventListener('resize', updateMobileTableWidth);

  portfolioSelect.addEventListener('change', () => {
    const data = portfolioData[portfolioSelect.value];
    document.querySelector('[data-value="patrimony"]').textContent = data.patrimony;
    document.querySelector('[data-value="positions"]').textContent = data.positions;
    document.querySelector('[data-value="return"]').textContent = data.return;
    document.querySelector('[data-value="return-rate"]').textContent = data.returnRate;
    document.querySelector('[data-value="income"]').textContent = data.income;
    document.querySelector('[data-value="largest"]').textContent = data.largest;
    document.querySelector('[data-value="largest-detail"]').textContent = data.largestDetail;
    announce(`Dados demonstrativos alterados para ${portfolioSelect.options[portfolioSelect.selectedIndex].text}.`);
  });

  refreshButton.addEventListener('click', () => {
    refreshButton.disabled = true;
    refreshButton.textContent = 'ATUALIZANDO...';
    quoteStatus.innerHTML = '<span class="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-white"></span>ATUALIZANDO COTAÇÕES DEMONSTRATIVAS...';
    setTimeout(() => {
      quoteStatus.innerHTML = '<span class="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent-green"></span>COTAÇÕES ATUALIZADAS AGORA';
      refreshButton.disabled = false;
      refreshButton.textContent = 'ATUALIZAR COTAÇÕES';
      announce('Cotações demonstrativas atualizadas.');
    }, 900);
  });

  document.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', () => {
      announce(`${button.dataset.action}: função disponível na próxima etapa do produto.`);
    });
  });

  document.querySelectorAll('.period-filter').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.period-filter').forEach((filter) => {
        filter.classList.remove('border-white', 'text-white');
        filter.classList.add('border-border-color', 'text-text-muted');
      });
      button.classList.remove('border-border-color', 'text-text-muted');
      button.classList.add('border-white', 'text-white');
      announce(`Filtro de evolução patrimonial alterado para ${button.dataset.period}.`);
    });
  });

  document.querySelectorAll('.asset-filter').forEach((button) => {
    button.addEventListener('click', () => {
      const selectedType = button.dataset.assetFilter;
      document.querySelectorAll('[data-asset-type]').forEach((row) => {
        row.classList.toggle('hidden', selectedType !== 'all' && row.dataset.assetType !== selectedType);
      });
      document.querySelectorAll('.asset-filter').forEach((filter) => {
        filter.classList.remove('border-white', 'text-white');
        filter.classList.add('border-border-color', 'text-text-muted');
      });
      button.classList.remove('border-border-color', 'text-text-muted');
      button.classList.add('border-white', 'text-white');
      announce(`Tabela de alocação filtrada por ${button.textContent}.`);
    });
  });
});
