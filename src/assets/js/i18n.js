/* ==========================================================================
   Med+Saúde — Motor Universal de Internacionalização PT-BR / EN (TreeWalker)
   Traduz 100% das 5 abas (Início, Guia Médico, Planos, Sobre Nós, Apresentação),
   dropdowns, barra de busca, cronômetro, cards e rodapé — preservando ícones,
   eventos onclick e reversão exata para o PT-BR original.
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'medsaude_lang';

  var EXACT = {
    // Navbar & Dropdowns
    'Início': 'Home',
    'Guia Médico': 'Medical Guide',
    'Planos de Saúde': 'Health Plans',
    'Sobre Nós': 'About Us',
    'Apresentação': 'Presentation',
    'Entrar': 'Sign In',
    'Categorias & Preços': 'Categories & Pricing',
    'Básico, Regional e Premium': 'Basic, Regional and Premium',
    'Simulador por Idade': 'Age Simulator',
    'Cálculo de mensalidade': 'Monthly fee calculator',
    'Matriz de Cobertura': 'Coverage Matrix',
    'Rol ANS, carências e urgência': 'ANS list, waiting periods & ER',
    'Squad Grupo 6': 'Squad Group 6',
    'Integrantes e papéis técnicos': 'Members and technical roles',
    'Escola da Nuvem': 'Escola da Nuvem',
    'Turma piloto e jornada Connect': 'Pilot cohort and Connect journey',

    // Hero
    'Atendimento Oficial em Curitiba (PR) & Rede Credenciada Nacional • Grupo 6 (Escola da Nuvem)': 'Official Service in Curitiba (PR) & Nationwide Network • Group 6 (Escola da Nuvem)',
    'Encontre o especialista ideal sem filas no': 'Find the right specialist with no lines in the',
    'Localize cardiologistas, ortopedistas e clínicas por especialidade e localidade. Agende sua consulta em segundos conversando com a assistente virtual Iara no Chat ou por Voz (com protocolo ANS RN 623 imediato).': 'Locate cardiologists, orthopedists and clinics by specialty and location. Book your appointment in seconds by chatting with virtual assistant Iara via Chat or Voice (with instant ANS RN 623 protocol).',
    'Todas as Especialidades': 'All Specialties',
    'Todas as Cidades': 'All Cities',
    'Todas as Cidades (Brasil)': 'All Cities (Brazil)',
    'Buscar no Guia': 'Search Guide',
    'Corpo Clínico Credenciado': 'Accredited Medical Team',
    'Cuidado que conecta': 'Care that connects',
    'Contact Center Inteligente': 'Intelligent Contact Center',
    'Monitoramento dos canais de atendimento': 'Real-time service channel monitoring',
    'Operação 24/7': '24/7 Operation',
    'Chat Online (Amazon Lex)': 'Online Chat (Amazon Lex)',
    'Interpretação de linguagem natural e busca no S3 em tempo real.': 'Natural language understanding and real-time S3 search.',
    'Canal de Voz (IA Agêntica)': 'Voice Channel (Agentic AI)',
    'Sem menus rígidos: compreensão de fala natural para idosos e urgências.': 'No rigid menus: natural speech understanding for seniors and urgencies.',
    'Disponível': 'Available',
    'Base de conhecimento integrada e respostas de cobertura e carência.': 'Integrated knowledge base with coverage and waiting-period answers.',
    'Sincronizado': 'Synced',
    'Transbordo Humano N1': 'Human Handoff N1',
    'Transferência humanizada preservando o histórico completo na tela do agente.': 'Humanized escalation preserving full history on the agent screen.',
    'Fila Reduzida': 'Short Queue',

    // Home Sections
    'Escola da Nuvem • Case 1': 'Escola da Nuvem • Case 1',
    'Solução Omnichannel com Inteligência Artificial': 'Omnichannel Solution with Artificial Intelligence',
    'Conectando beneficiários a especialistas através de Chatbot Lex, Telefonia Inteligente e Amazon Q in Connect.': 'Connecting beneficiaries to specialists through Lex Chatbot, Smart Telephony and Amazon Q in Connect.',
    'Guia Médico Interativo': 'Interactive Medical Guide',
    'Consulte especialistas por bairro, especialidade e telemedicina com agendamento direto e sem filas.': 'Search specialists by neighborhood, specialty and telemedicine with direct booking and no lines.',
    'Acessar Guia →': 'Access Guide →',
    'Tabela comparativa, carências reduzidas e simulador de mensalidades para o Pará e Brasil.': 'Comparison table, reduced waiting periods and monthly fee simulator for Pará and Brazil.',
    'Simular Planos →': 'Simulate Plans →',
    'Integrantes do Grupo 6': 'Group 6 Squad Members',
    'Conheça os profissionais da Escola da Nuvem responsáveis pelo desenvolvimento e engenharia da solução.': 'Meet the Escola da Nuvem professionals responsible for developing and engineering the solution.',
    'Conhecer Equipe →': 'Meet the Team →',
    'Governança de Dados': 'Data Governance',
    'Tratamento de Dados e Governança LGPD': 'Data Processing & LGPD Governance',
    'Criptografia KMS & TLS 1.2+': 'KMS Encryption & TLS 1.2+',
    'Proteção de Dados Sensíveis & Mascaramento': 'Sensitive Data Protection & Masking',
    'Auditoria & Rastreabilidade': 'Auditing & Traceability',
    'Números da Operadora': 'Operator Metrics',
    'Impacto e Cobertura no Estado do Pará': 'Impact & Coverage in the State of Pará',
    'Rede Credenciada Pará': 'Accredited Network',
    'Principais Hospitais e Centros de Diagnóstico': 'Top Hospitals & Diagnostic Centers',
    'Experiência do Paciente': 'Patient Experience',
    'O que Dizem Nossos Beneficiários': 'What Our Beneficiaries Say',
    'Governança de Dados & Privacidade: Diretrizes em conformidade com a LGPD.': 'Data Governance & Privacy: Guidelines aligned with Brazil\'s LGPD.',

    // Guia Médico
    'Rede Credenciada Med+Saúde': 'Med+Saúde Accredited Network',
    'Especialistas e Clínicas Credenciadas': 'Accredited Specialists & Clinics',
    'Todas as Regiões': 'All Regions',
    'Região Sul': 'South Region',
    'Região Sudeste': 'Southeast Region',
    'Região Norte': 'North Region',
    'Região Nordeste': 'Northeast Region',
    'Região Centro-Oeste': 'Center-West Region',
    'Limpar Filtros': 'Clear Filters',
    'Todas (25)': 'All (25)',
    'Cardiologia': 'Cardiology',
    'Ortopedia': 'Orthopedics',
    'Pediatria': 'Pediatrics',
    'Pneumologia': 'Pulmonology',
    'Dermatologia': 'Dermatology',
    'Neurologia': 'Neurology',
    'Gastroenterologia': 'Gastroenterology',
    'Ginecologia': 'Gynecology',
    'Clínica Geral': 'General Practice',
    'Endocrinologia': 'Endocrinology',
    'Oftalmologia': 'Ophthalmology',
    'Infectologia': 'Infectious Disease',
    'Geriatria': 'Geriatrics',
    'Otorrinolaringologia': 'Otolaryngology',
    'Psiquiatria': 'Psychiatry',
    'Urologia': 'Urology',
    'Reumatologia': 'Rheumatology',
    'Agendar Consulta': 'Book Appointment',

    // Planos
    'Nossos Planos': 'Our Plans',
    'Planos sob Medida para Você e Sua Família': 'Tailored Plans for You and Your Family',
    'Med+ Básico': 'Med+ Basic',
    'Med+ Especial': 'Med+ Special',
    'Med+ Premium': 'Med+ Premium',
    ',90 /mês': ',90 /mo',
    'Consultar Detalhes': 'View Details',
    'Falar com Consultor': 'Talk to a Specialist',
    'Solicitar Proposta': 'Request Quote',
    'Simulador de Mensalidades': 'Monthly Fee Simulator',
    'Calcule sua Mensalidade por Idade e Plano': 'Calculate Your Monthly Fee by Age & Plan',
    'Categoria do Plano:': 'Plan Category:',
    'Med+ Básico (Enfermaria Regional PA)': 'Med+ Basic (Regional Ward)',
    'Med+ Especial (Apartamento Nacional)': 'Med+ Special (National Room)',
    'Med+ Premium (VIP & Concierge)': 'Med+ Premium (VIP & Concierge)',
    'Faixa Etária:': 'Age Bracket:',
    '0 a 18 anos': '0 to 18 yrs',
    '19 a 23 anos': '19 to 23 yrs',
    '24 a 28 anos': '24 to 28 yrs',
    '29 a 33 anos': '29 to 33 yrs',
    '34 a 38 anos': '34 to 38 yrs',
    '39 a 43 anos': '39 to 43 yrs',
    '44 a 48 anos': '44 to 48 yrs',
    '49 a 53 anos': '49 to 53 yrs',
    '54 a 58 anos': '54 to 58 yrs',
    '59 anos ou mais': '59 yrs or older',
    'Valor da Mensalidade': 'Monthly Fee',
    'Transparência Total': 'Full Transparency',
    'Matriz Comparativa de Coberturas e Benefícios': 'Coverage & Benefits Comparison Matrix',
    'Benefício / Cobertura': 'Benefit / Coverage',

    // Sobre Nós
    'Escola da Nuvem • Grupo 6': 'Escola da Nuvem • Group 6',
    'Conheça os Integrantes do Grupo 6': 'Meet the Group 6 Squad',
    'Nota Arquitetural de Escopo: O Agente AWS Connect é o Produto Central': 'Architectural Scope Note: The AWS Connect Agent Is the Core Product',
    'Fluxos de Atendimento & Voz': 'Contact Flows & Voice',
    'Arquiteto de Fluxos & Voz': 'Flow & Voice Architect',
    'Fluxos de Atendimento': 'Contact Flows',
    'Bot, IA Generativa & Governança': 'Bot, Generative AI & Governance',
    'Dev, Governança & IA Generativa': 'Dev, Governance & Generative AI',
    'Dev Conversacional & Linguagem Natural': 'Conversational Dev & Natural Language',
    'Dados, Conhecimento & Portal Web': 'Data, Knowledge & Web Portal',
    'Cloud, Dados & Portal Web': 'Cloud, Data & Web Portal',
    'Modelagem de Dados & Base de Conhecimento': 'Data Modeling & Knowledge Base',
    'Análise de Dados, Métricas & Qualidade': 'Data Analysis, Metrics & QA',
    'Métricas & Dashboards': 'Metrics & Dashboards',
    'Análise de Dados, Métricas & QA': 'Data Analysis, Metrics & QA',
    'Entregáveis do Projeto': 'Project Deliverables',
    'Resultados de Desenvolvimento da Squad': 'Squad Development Outcomes',
    'Capacitação Profissional AWS': 'AWS Professional Training',
    'Desenvolvido no Programa Escola da Nuvem': 'Built in the Escola da Nuvem Program',
    'Acessar Guia Médico': 'Open Medical Guide',

    // Apresentação (Pitch)
    'TURMA PILOTO AWS CONNECT • ESCOLA DA NUVEM | GRUPO 6': 'AWS CONNECT PILOT COHORT • ESCOLA DA NUVEM | GROUP 6',
    'Apresentação do Projeto': 'Project Presentation',
    'Roteiro oficial de 9 blocos e 3 demonstrações (10 minutos) para a banca examinadora.': 'Official 9-block script and 3 live demos (10 minutes) for the review panel.',
    'TEMPO DO PITCH (META: 10 MIN)': 'PITCH TIMER (GOAL: 10 MIN)',
    'Iniciar': 'Start',
    'Reiniciar': 'Reset',
    'Parar': 'Stop',
    'GRAVAÇÃO OFICIAL': 'OFFICIAL RECORDING',
    'Gravação Oficial': 'Official Recording',
    'Vídeo de Apresentação da Squad Grupo 6': 'Squad Group 6 Presentation Video',
    'ASSISTIR NO YOUTUBE': 'WATCH ON YOUTUBE',
    '1. O Problema da Dona Maria': '1. Dona Maria\'s Problem',
    '2. A Solução Iara & Lex V2': '2. Iara & Lex V2 Solution',
    'Demo 1 · Chat (Lucas)': 'Demo 1 · Chat (Lucas)',
    '3. Base S3 & Q in Connect': '3. S3 Base & Q in Connect',
    '4. Telefonia & Escuta 6s': '4. Telephony & 6s Listening',
    'Demo 2 · Voz (Dona Josefa)': 'Demo 2 · Voice (Dona Josefa)',
    '5. Transbordo N1 Humano': '5. Human N1 Handoff',
    'Demo 3 · Tela CCP & SAMU 192': 'Demo 3 · CCP Screen & SAMU 192',
    '6. O Portal do Lucivaldo': '6. Lucivaldo\'s Portal',
    '7. Telemetria & Testes': '7. Telemetry & Testing',
    '8. Antes × Depois & Fim': '8. Before × After & Closing',
    'Hoje, achar um médico é esperar na fila': 'Today, finding a doctor means waiting in line',
    'Iara: chat e voz, 24 horas, um só fluxo': 'Iara: chat and voice, 24/7, a single flow',
    'A resposta vem da base do Guia Médico no S3': 'Answers come straight from the S3 Medical Guide base',
    'Ouvir no Vídeo [00:00]': 'Listen in Video [00:00]',
    'Ouvir no Vídeo [00:49]': 'Listen in Video [00:49]',

    // Footer
    'Navegação': 'Navigation',
    'Canais & Atendimento': 'Channels & Support',
    'Projeto em Equipe — Curso de Amazon Connect (Escola da Nuvem • Grupo 6)': 'Team Project — Amazon Connect Course (Escola da Nuvem • Group 6)',
    'Desenvolvido por Lucivaldo Junior • Engenheiro de Software': 'Developed by Lucivaldo Junior • Software Engineer',
    'Guia': 'Guide',
    'Planos': 'Plans'
  };

  function norm(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function translateTextNodes(isEn) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE') {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest('#medsaude-lang-toggle')) return NodeFilter.FILTER_REJECT;
        if (!node.textContent || !node.textContent.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var node;
    while ((node = walker.nextNode())) {
      if (node._ptOrig === undefined) {
        node._ptOrig = node.textContent;
      }
      if (!isEn) {
        if (node.textContent !== node._ptOrig) node.textContent = node._ptOrig;
        continue;
      }
      var clean = norm(node._ptOrig);
      var replacement = EXACT[clean];
      if (!replacement) {
        // Regras dinâmicas simples para padrões repetidos
        if (/^Ouvir no Vídeo \[/.test(clean)) replacement = clean.replace('Ouvir no Vídeo', 'Listen in Video');
        else if (/^Médico ou bairro/.test(clean)) replacement = clean;
      }
      if (replacement) {
        var lead = (node._ptOrig.match(/^\s*/) || [''])[0];
        var trail = (node._ptOrig.match(/\s*$/) || [''])[0];
        node.textContent = lead + replacement + trail;
      }
    }
  }

  function translateAttributes(isEn) {
    var input = document.getElementById('input-busca-geral');
    if (input) {
      if (!input._ptPlaceholder) input._ptPlaceholder = input.getAttribute('placeholder') || '';
      input.setAttribute('placeholder', isEn ? 'Doctor name or neighborhood...' : input._ptPlaceholder);
    }
  }

  function apply(lang) {
    var safe = lang === 'en' ? 'en' : 'pt';
    var isEn = safe === 'en';
    localStorage.setItem(KEY, safe);
    document.documentElement.lang = isEn ? 'en' : 'pt-BR';
    document.title = isEn
      ? 'Med+Saúde | Smart Medical Guide & Omnichannel Support'
      : 'Med+Saúde | Guia Médico Inteligente & Atendimento Omnichannel';

    translateTextNodes(isEn);
    translateAttributes(isEn);

    document.querySelectorAll('#medsaude-lang-toggle button').forEach(function (btn) {
      var active = btn.dataset.lang === safe;
      btn.classList.toggle('active', active);
      btn.style.background = active ? '#0284c7' : 'transparent';
      btn.style.color = active ? '#ffffff' : '';
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function init() {
    var initial = localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
    apply(initial);

    // Reaplica tradução quando o app.js repopular selects ou cards
    var reapplyTimer = null;
    ['#select-especialidade', '#select-cidade'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el && window.MutationObserver) {
        new MutationObserver(function () {
          clearTimeout(reapplyTimer);
          reapplyTimer = setTimeout(function () {
            if (localStorage.getItem(KEY) === 'en') translateTextNodes(true);
          }, 80);
        }).observe(el, { childList: true });
      }
    });

    window.addEventListener('load', function () {
      if (localStorage.getItem(KEY) === 'en') apply('en');
    });
  }

  window.MedSaudeI18n = { apply: apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
