/* ==========================================================================
   Med+Saúde — Tradutor Completo PT-BR / EN (Auditoria real das 5 abas + Q&A)
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'medsaude_lang';
  var EXACT = {
  "Med+Saúde | Guia Médico Inteligente & Atendimento Omnichannel": "Med+Saúde | Smart Medical Guide & Omnichannel Support",
  "Início": "Home",
  "Guia Médico": "Medical Guide",
  "Planos de Saúde": "Health Plans",
  "Sobre Nós": "About Us",
  "Sobre Nós (Grupo 6)": "About Us (Group 6)",
  "Apresentação": "Presentation",
  "Roteiro de Apresentação": "Presentation Script",
  "Páginas do Portal": "Portal Pages",
  "Canais de Atendimento": "Support Channels",
  "Central de Voz 0800": "0800 Voice Center",
  "Conversar com Iara": "Chat with Iara",
  "Alternar Tema": "Toggle Theme",
  "Tamanho do Texto": "Text Size",
  "Entrar": "Sign In",
  "Categorias & Preços": "Categories & Pricing",
  "Básico, Regional e Premium": "Basic, Regional and Premium",
  "Simulador por Idade": "Age Simulator",
  "Cálculo de mensalidade": "Monthly fee calculator",
  "Matriz de Cobertura": "Coverage Matrix",
  "Rol ANS, carências e urgência": "ANS list, waiting periods & ER",
  "Squad Grupo 6": "Squad Group 6",
  "Integrantes e papéis técnicos": "Members and technical roles",
  "Escola da Nuvem": "Escola da Nuvem",
  "Turma piloto e jornada Connect": "Pilot cohort and Connect journey",
  "Topo": "Top",
  "Atendimento Oficial em Curitiba (PR) & Rede Credenciada Nacional • Grupo 6 (Escola da Nuvem)": "Official Service in Curitiba (PR) & Nationwide Network • Group 6 (Escola da Nuvem)",
  "Encontre o especialista ideal sem filas no": "Find the right specialist with no lines in the",
  "Localize cardiologistas, ortopedistas e clínicas por especialidade e localidade. Agende sua consulta em segundos conversando com a assistente virtual Iara no Chat ou por Voz (com protocolo ANS RN 623 imediato).": "Locate cardiologists, orthopedists and clinics by specialty and location. Book your appointment in seconds by chatting with virtual assistant Iara via Chat or Voice (with instant ANS RN 623 protocol).",
  "Todas as Especialidades": "All Specialties",
  "Todas as Cidades": "All Cities",
  "Todas as Cidades (Brasil)": "All Cities (Brazil)",
  "Buscar no Guia": "Search Guide",
  "Corpo Clínico Credenciado": "Accredited Medical Team",
  "Cuidado que conecta": "Care that connects",
  "Contact Center Inteligente": "Intelligent Contact Center",
  "Monitoramento dos canais de atendimento": "Real-time service channel monitoring",
  "Operação 24/7": "24/7 Operation",
  "Chat Online (Amazon Lex)": "Online Chat (Amazon Lex)",
  "Interpretação de linguagem natural e busca no S3 em tempo real.": "Natural language understanding and real-time S3 search.",
  "Canal de Voz (IA Agêntica)": "Voice Channel (Agentic AI)",
  "Sem menus rígidos: compreensão de fala natural para idosos e urgências.": "No rigid menus: natural speech understanding for seniors and urgencies.",
  "Disponível": "Available",
  "Base de conhecimento integrada e respostas de cobertura e carência.": "Integrated knowledge base with coverage and waiting-period answers.",
  "Sincronizado": "Synced",
  "Transbordo Humano N1": "Human Handoff N1",
  "Transferência humanizada preservando o histórico completo na tela do agente.": "Humanized escalation preserving full history on the agent screen.",
  "Fila Reduzida": "Short Queue",
  "Escola da Nuvem • Case 1": "Escola da Nuvem • Case 1",
  "Solução Omnichannel com Inteligência Artificial": "Omnichannel Solution with Artificial Intelligence",
  "Conectando beneficiários a especialistas através de Chatbot Lex, Telefonia Inteligente e Amazon Q in Connect.": "Connecting beneficiaries to specialists through Lex Chatbot, Smart Telephony and Amazon Q in Connect.",
  "Guia Médico Interativo": "Interactive Medical Guide",
  "Consulte especialistas por bairro, especialidade e telemedicina com agendamento direto e sem filas.": "Search specialists by neighborhood, specialty and telemedicine with direct booking and no lines.",
  "Acessar Guia →": "Access Guide →",
  "Tabela comparativa, carências reduzidas e simulador de mensalidades para o Pará e Brasil.": "Comparison table, reduced waiting periods and monthly fee simulator for Pará and Brazil.",
  "Simular Planos →": "Simulate Plans →",
  "Integrantes do Grupo 6": "Group 6 Squad Members",
  "Conheça os profissionais da Escola da Nuvem responsáveis pelo desenvolvimento e engenharia da solução.": "Meet the Escola da Nuvem professionals responsible for developing and engineering the solution.",
  "Conhecer Equipe →": "Meet the Team →",
  "Governança de Dados": "Data Governance",
  "Tratamento de Dados e Governança LGPD": "Data Processing & LGPD Governance",
  "A arquitetura do": "The architecture built by",
  "Grupo 6": "Group 6",
  "foi implementada seguindo rigorosas salvaguardas técnicas e diretrizes de conformidade da": "was implemented following strict technical safeguards and compliance guidelines of",
  "LGPD (Lei Geral de Proteção de Dados)": "LGPD (Brazil General Data Protection Law)",
  "para proteção absoluta de dados de saúde e informações médicas sensíveis.": "for complete protection of health data and sensitive medical information.",
  "Criptografia KMS & TLS 1.2+": "KMS Encryption & TLS 1.2+",
  "Gravações e base do Guia Médico no Amazon S3 criptografados em repouso com": "Recordings and Medical Guide knowledge base in Amazon S3 encrypted at rest with",
  ". Sessões de voz, chat e APIs trafegam com": ". Voice, chat and API sessions travel with",
  "ponta a ponta.": "end to end.",
  "Proteção de Dados Sensíveis & Mascaramento": "Sensitive Data Protection & Masking",
  "Mascaramento e anonimização de informações clínicas sensíveis (sintomas, CPF) nos fluxos do Contact Flow, prevenindo exposição de dados em texto plano no": "Masking and anonymization of sensitive clinical information (symptoms, tax ID) inside Contact Flows, preventing plaintext exposure in",
  "Políticas de menor privilégio no": "Least-privilege policies in",
  ": separação estrita de perfis de atendentes (fila": ": strict separation of agent profiles (queue",
  "), bot Lex V2 e leitura restrita do bucket S3 sem permissão pública.": "), Lex V2 bot and restricted read access to the private S3 bucket.",
  "Auditoria & Rastreabilidade": "Auditing & Traceability",
  "Trilha de eventos via": "Event trail via",
  "com retenção controlada dos registros de rastreamento de contato (CTR) para auditorias técnicas e conformidade regulatória.": "with controlled retention of Contact Trace Records (CTR) for technical audits and regulatory compliance.",
  "Governança de Dados & Privacidade: Diretrizes em conformidade com a LGPD.": "Data Governance & Privacy: Guidelines aligned with Brazil's LGPD.",
  "Números da Operadora": "Operator Metrics",
  "Impacto e Cobertura no Estado do Pará": "Impact & Coverage in the State of Pará",
  "Conectando vidas a cuidados de saúde humanizados com infraestrutura médica e tecnológica de ponta.": "Connecting lives to humanized healthcare with cutting-edge medical and cloud infrastructure.",
  "Beneficiários Ativos no Pará": "Active Beneficiaries in Pará",
  "Médicos Cooperados & Clínicas": "Accredited Doctors & Clinics",
  "Hospitais & Prontos-Socorros": "Hospitals & ER Centers",
  "Disponibilidade na AWS": "AWS Availability",
  "Rede Credenciada Pará": "Accredited Network",
  "Principais Hospitais e Centros de Diagnóstico": "Top Hospitals & Diagnostic Centers",
  "Atendimento emergencial e agendado com tecnologia e acolhimento em Belém e Região Metropolitana.": "Emergency and scheduled care with technology and warmth across Belém and Metro Area.",
  "Pronto Atendimento Adulto/Infantil 24h & UTI de Alta Complexidade.": "24/7 Adult/Pediatric ER & High-Complexity ICU.",
  "Centro Cirúrgico Avançado, Maternidade e Centro Cardiológico.": "Advanced Surgical Center, Maternity & Cardiology Unit.",
  "Referência em Ortopedia, Traumatologia e Medicina Diagnóstica.": "Reference center in Orthopedics, Traumatology & Diagnostics.",
  "Ressonância Magnética, Tomografia Computadorizada e Laboratório.": "MRI, CT Scan & Clinical Laboratory.",
  "Experiência do Paciente": "Patient Experience",
  "O que Dizem Nossos Beneficiários": "What Our Beneficiaries Say",
  "Histórias reais de quem precisou de agilidade e foi atendido sem filas pela nossa inteligência artificial.": "Real stories from patients who needed speed and were helped with zero lines by our AI.",
  "\"Eu tinha receio de usar robô por causa da minha idade, mas liguei pro atendimento e a voz da Iara me entendeu perfeitamente! Falei que precisava de especialista em Curitiba e ela localizou o médico na hora, sem menu chato. Nota mil!\"": "\"I was hesitant to talk to a bot because of my age, but I called in and Iara understood me right away! I asked for a specialist in Curitiba and she found the doctor immediately, with no annoying menus. Ten out of ten!\"",
  "Beneficiária Med+Saúde • Atendimento Humanizado": "Med+Saúde Beneficiary • Humanized Care",
  "\"No meio da correria do trabalho precisei agendar um ortopedista pra uma lesão no joelho. Pelo chat aqui no celular, em 40 segundos escolhi o horário em Ananindeua e já recebi o protocolo no WhatsApp.\"": "\"In the middle of a busy workday I needed to book an orthopedist for a knee injury. Through the mobile chat, in 40 seconds I picked a slot in Ananindeua and received the protocol on WhatsApp.\"",
  "Engenheiro Civil • Cidade Nova, Ananindeua/PA": "Civil Engineer • Cidade Nova, Ananindeua/PA",
  "\"Como médico cooperado, percebi uma queda de mais de 40% no não comparecimento às consultas. Os pacientes chegam informados, com guia autorizada e dados já integrados ao sistema.\"": "\"As an accredited physician, I saw over a 40% drop in no-shows. Patients arrive informed, with authorized referrals and their details already integrated.\"",
  "Cardiologista Credenciado • CRM/PA 6720": "Accredited Cardiologist • CRM/PA 6720",
  "Rede Credenciada Med+Saúde": "Med+Saúde Accredited Network",
  "Especialistas e Clínicas Credenciadas": "Accredited Specialists & Clinics",
  "Consulte a disponibilidade de consultas presenciais e por telemedicina em nossa base de dados oficial.": "Check in-person and telemedicine appointment availability in our official directory.",
  "Todas as Regiões": "All Regions",
  "Região Sul": "South Region",
  "Região Sudeste": "Southeast Region",
  "Região Norte": "North Region",
  "Região Nordeste": "Northeast Region",
  "Região Centro-Oeste": "Center-West Region",
  "Limpar Filtros": "Clear Filters",
  "Exibindo": "Showing",
  "credenciados": "accredited providers",
  "Todas (25)": "All (25)",
  "Cardiologia": "Cardiology",
  "Ortopedia": "Orthopedics",
  "Ortopedia & Traumatologia": "Orthopedics & Traumatology",
  "Pediatria": "Pediatrics",
  "Pneumologia": "Pulmonology",
  "Dermatologia": "Dermatology",
  "Neurologia": "Neurology",
  "Gastroenterologia": "Gastroenterology",
  "Ginecologia": "Gynecology",
  "Clínica Geral": "General Practice",
  "Endocrinologia": "Endocrinology",
  "Oftalmologia": "Ophthalmology",
  "Infectologia": "Infectious Disease",
  "Geriatria": "Geriatrics",
  "Otorrinolaringologia": "Otolaryngology",
  "Psiquiatria": "Psychiatry",
  "Urologia": "Urology",
  "Reumatologia": "Rheumatology",
  "Sul • Destaque Chat": "South • Chat Highlight",
  "Sul • Destaque Voz": "South • Voice Highlight",
  "Acessível PNE & Idosos:": "Accessible (Seniors & Mobility):",
  "Edifício 100% acessível, rampa frontal suave e elevadores amplos para macas.": "100% accessible building, gentle front ramp and wide stretcher elevators.",
  "Atendimento especializado para idosos, prevenção de quedas, artrose e joelho.": "Specialized care for seniors, fall prevention, osteoarthritis and knee care.",
  "Segunda a Quinta: 08:15 a 15:30": "Monday to Thursday: 08:15 to 15:30",
  "Segunda, Quarta e Sexta: 08:30 a 16:30": "Monday, Wednesday & Friday: 08:30 to 16:30",
  "/ 5.0 no Guia Nacional": "/ 5.0 in National Guide",
  "Próximos horários disponíveis:": "Next available slots:",
  "Amanhã às 08:30": "Tomorrow at 08:30",
  "Amanhã às 10:15": "Tomorrow at 10:15",
  "Quinta às 14:15": "Thursday at 14:15",
  "Quarta às 10:00": "Wednesday at 10:00",
  "Sexta às 14:00": "Friday at 14:00",
  "Agendar Consulta": "Book Appointment",
  "Nossos Planos": "Our Plans",
  "Planos sob Medida para Você e Sua Família": "Tailored Plans for You and Your Family",
  "Ampla cobertura nacional, rede própria e credenciada de excelência.": "Broad nationwide coverage with owned and accredited top-tier hospitals.",
  "1. Categorias & Preços": "1. Categories & Pricing",
  "2. Simulador por Idade": "2. Age Simulator",
  "3. Matriz de Cobertura": "3. Coverage Matrix",
  "Consultar Especialistas →": "Browse Specialists →",
  "PLANO AMBULATORIAL & HOSPITALAR": "OUTPATIENT & HOSPITAL PLAN",
  "Med+ Básico": "Med+ Basic",
  "Med+ Especial": "Med+ Special",
  "Med+ Premium": "Med+ Premium",
  ",90 /mês": ",90 /mo",
  "Atendimento ambulatorial e hospitalar com enfermaria regional (Belém e Ananindeua).": "Outpatient and inpatient care with regional shared room (Belém & Ananindeua).",
  "Consultas em todas as especialidades": "Appointments across all specialties",
  "Pronto Atendimento Virtual 24h via IA Iara": "24/7 Virtual Urgent Care via Iara AI",
  "Exames laboratoriais e radiografia simples": "Lab tests and basic X-rays",
  "Internação em Enfermaria Regional": "Regional shared-room hospitalization",
  "Consultar Detalhes": "View Details",
  "Mais Procurado": "Most Popular",
  "COBERTURA NACIONAL COMPLETA": "FULL NATIONWIDE COVERAGE",
  "Quarto individual, cobertura nacional e ampla rede de laboratórios e hospitais.": "Private room, nationwide coverage and broad hospital/lab network.",
  "Todas as coberturas do Med+ Básico": "Everything in Med+ Basic",
  "Acomodação em Apartamento Privativo": "Private hospital room",
  "Reembolso de consultas e exames": "Reimbursement for visits & exams",
  "Cobertura nacional completa com urgência 24h": "Full nationwide coverage with 24/7 ER",
  "Parto e internações de alta complexidade": "Maternity and high-complexity inpatient care",
  "Falar com Consultor": "Talk to a Specialist",
  "LINHA EXECUTIVA & PREMIUM": "EXECUTIVE & PREMIUM LINE",
  "Centros de referência de ponta, vacinas internacionais, concierge e coleta em casa.": "Top reference centers, international vaccines, concierge and home lab collection.",
  "Hospitais de primeira linha (Einstein, Sírio, Porto Dias)": "Tier-1 hospitals (Einstein, Sírio, Porto Dias)",
  "Seguro viagem internacional (US$ 60.000)": "International travel insurance ($60,000)",
  "Coleta domiciliar de exames laboratoriais": "At-home laboratory sample collection",
  "Reembolso com teto diferenciado em até 48h": "Premium reimbursement cap within 48h",
  "Atendimento Concierge exclusivo com Iara VIP": "Exclusive Concierge care with Iara VIP",
  "Solicitar Proposta": "Request Quote",
  "Simulador de Mensalidades": "Monthly Fee Simulator",
  "Calcule sua Mensalidade por Idade e Plano": "Calculate Your Monthly Fee by Age & Plan",
  "Selecione a categoria desejada e a faixa etária para visualizar os valores oficiais regulamentados pela ANS.": "Select a plan category and age bracket to view official ANS-regulated pricing.",
  "Categoria do Plano:": "Plan Category:",
  "Med+ Básico (Enfermaria Regional PA)": "Med+ Basic (Regional Ward)",
  "Med+ Especial (Apartamento Nacional)": "Med+ Special (National Room)",
  "Med+ Premium (VIP & Concierge)": "Med+ Premium (VIP & Concierge)",
  "Faixa Etária:": "Age Bracket:",
  "0 a 18 anos": "0 to 18 yrs",
  "19 a 23 anos": "19 to 23 yrs",
  "24 a 28 anos": "24 to 28 yrs",
  "29 a 33 anos": "29 to 33 yrs",
  "34 a 38 anos": "34 to 38 yrs",
  "39 a 43 anos": "39 to 43 yrs",
  "44 a 48 anos": "44 to 48 yrs",
  "49 a 53 anos": "49 to 53 yrs",
  "54 a 58 anos": "54 to 58 yrs",
  "59 anos ou mais": "59 yrs or older",
  "Valor da Mensalidade": "Monthly Fee",
  "Med+ Especial • Faixa: 29-33 anos • Carência zero online": "Med+ Special • Bracket: 29-33 yrs • Zero online waiting period",
  "Transparência Total": "Full Transparency",
  "Matriz Comparativa de Coberturas e Benefícios": "Coverage & Benefits Comparison Matrix",
  "Confira o comparativo detalhado de cada plano e escolha a melhor opção para sua família ou empresa.": "Compare each plan in detail and pick the best option for your family or company.",
  "Benefício / Cobertura": "Benefit / Coverage",
  "Tipo de Acomodação": "Room Type",
  "Enfermaria Coletiva": "Shared Ward",
  "Apartamento Individual": "Private Room",
  "Suíte VIP c/ Acompanhante": "VIP Suite w/ Companion",
  "Abrangência Geográfica": "Geographic Coverage",
  "Regional (Pará)": "Regional (Pará)",
  "Nacional": "Nationwide",
  "Nacional + Internacional": "Nationwide + International",
  "Telemedicina 24h c/ IA Iara": "24/7 Telemedicine w/ Iara AI",
  "Ilimitada": "Unlimited",
  "Ilimitada VIP": "Unlimited VIP",
  "Parto e Obstetrícia": "Maternity & Obstetrics",
  "Não incluso": "Not included",
  "Incluso": "Included",
  "Incluso c/ Suite Especial": "Included w/ Special Suite",
  "Reembolso de Consultas": "Visit Reimbursement",
  "Sem reembolso": "No reimbursement",
  "R$ 180,00 por consulta": "R$ 180.00 per visit",
  "R$ 450,00 por consulta": "R$ 450.00 per visit",
  "Coleta Domiciliar de Exames": "At-Home Lab Collection",
  "Coparticipação reduzida": "Reduced co-pay",
  "Gratuita e Ilimitada": "Free & Unlimited",
  "Desconto em Medicamentos": "Pharmacy Discount",
  "Até 35% em farmácias": "Up to 35% at pharmacies",
  "Até 50% em farmácias": "Up to 50% at pharmacies",
  "Até 65% em farmácias": "Up to 65% at pharmacies",
  "Escola da Nuvem • Grupo 6": "Escola da Nuvem • Group 6",
  "Conheça os Integrantes do Grupo 6": "Meet the Group 6 Squad",
  "Equipe multidisciplinar responsável pelo planejamento, arquitetura em nuvem e implementação da jornada omnichannel no Amazon Connect para o Case 1 da Med+Saúde.": "Multidisciplinary team responsible for planning, cloud architecture and implementing the omnichannel Amazon Connect journey for Med+Saúde Case 1.",
  "Nota Arquitetural de Escopo: O Agente AWS Connect é o Produto Central": "Architectural Scope Note: The AWS Connect Agent Is the Core Product",
  "O projeto central desenvolvido pelo": "The core project built by",
  "é a solução de": "is the",
  "Contact Center Omnichannel e Agente Inteligente na AWS (Amazon Connect + Lex V2 + Q in Connect + S3)": "Omnichannel Contact Center & Intelligent Agent on AWS (Amazon Connect + Lex V2 + Q in Connect + S3)",
  ". Este portal web foi concebido e desenvolvido do zero por": ". This web portal was designed and built from scratch by",
  "para materializar os requisitos estipulados no documento oficial do": "to bring to life every requirement in the official",
  "da Escola da Nuvem, funcionando como vitrine executiva de engenharia, simulador da jornada do paciente e central unificada de documentação de todas as áreas de engenharia do projeto.": "from Escola da Nuvem, acting as an executive engineering showcase, patient-journey simulator and unified documentation hub across every engineering track.",
  "1. Integrantes da Squad": "1. Squad Members",
  "2. Indicadores do Projeto": "2. Project Indicators",
  "Fluxos de Atendimento & Voz": "Contact Flows & Voice",
  "Arquiteto de Fluxos & Voz": "Flow & Voice Architect",
  "Fluxos de Atendimento": "Contact Flows",
  "Bot, IA Generativa & Governança": "Bot, Generative AI & Governance",
  "Dev, Governança & IA Generativa": "Dev, Governance & Generative AI",
  "Dev Conversacional & Linguagem Natural": "Conversational Dev & Natural Language",
  "Dados, Conhecimento & Portal Web": "Data, Knowledge & Web Portal",
  "Cloud, Dados & Portal Web": "Cloud, Data & Web Portal",
  "Modelagem de Dados & Base de Conhecimento": "Data Modeling & Knowledge Base",
  "Análise de Dados, Métricas & Qualidade": "Data Analysis, Metrics & QA",
  "Métricas & Dashboards": "Metrics & Dashboards",
  "Análise de Dados, Métricas & QA": "Data Analysis, Metrics & QA",
  "Responsável pelos fluxos de atendimento no Amazon Connect. Desenhou o esboço do fluxo ponta a ponta, iniciou o fluxo de voz em linguagem natural para o público idoso e publicou o fluxo de chat e voz em pt-BR, com protocolo de atendimento, fila AgenteN1, urgência com prioridade e atributos de motivo e resultado para o atendente e as métricas.": "Responsible for Amazon Connect contact flows. Designed the end-to-end flow blueprint, initiated the natural-language voice flow for seniors and published chat/voice flows in pt-BR with protocol IDs, AgenteN1 queue, priority emergency routing and context attributes.",
  "Integrante da equipe de fluxos do Amazon Connect na formação inicial do grupo. Precisou se afastar durante o desenvolvimento, e o trabalho seguiu com o Daniel e Jessie no apoio.": "Member of the Amazon Connect flows track during the initial squad formation. Had to step away during development, with Daniel and Jessie supporting the remaining work.",
  "Criou o bot Lex de triagem e configurou os agentes de IA da Iara no Q in Connect. Desenvolveu as Lambdas e o DynamoDB de protocolo e agendamento, depurando os erros pelo CloudWatch, e criou o widget do site. Organizou a squad no Trello, com as tarefas e os prazos de cada etapa. Conduziu as demonstrações com a Paula.": "Built the triage Lex bot and configured Iara's AI agents in Q in Connect. Developed the protocol/booking Lambdas and DynamoDB tables, debugged via CloudWatch and embedded the web widget. Managed the squad in Trello and led live demos with Paula.",
  "Desenvolveu no bot Lex as intenções BuscarPorLocalidade e AgendarConsulta: frases de exemplo em linguagem natural, slots de especialidade, cidade, data e horário e a confirmação do agendamento. Conduziu com a Jessie as demonstrações de chat e voz.": "Built the BuscarPorLocalidade and AgendarConsulta intents in Amazon Lex: natural-language utterances, specialty/city/date/time slots and booking confirmation. Co-led the chat and voice demos with Jessie.",
  "Desenvolveu integralmente o projeto do site Med+Saúde com base em 100% dos requisitos estipulados no documento oficial do": "Built the entire Med+Saúde web portal based on 100% of the requirements from the official",
  "da Escola da Nuvem, conectando a simulação do Chat online e centralizando as documentações do grupo. Liderou a Frente C no provisionamento do Amazon S3 (": "from Escola da Nuvem, integrating the online chat simulation and centralizing team documentation. Led Track C on Amazon S3 provisioning (",
  "), estruturação da Base de Conhecimento única para o Amazon Q in Connect, engenharia dos 25 especialistas com cenários de Curitiba-PR e governança de dados compatível com LGPD.": "), single Markdown knowledge base design for Amazon Q in Connect, 25-specialist dataset engineering and LGPD-compliant data governance.",
  "Responsável pela base de dados do Guia Médico: elaborou e entregou o documento com os 25 médicos credenciados fictícios, em 17 especialidades, com endereço, dias e horários de atendimento. É essa base que a Iara consulta em tempo real pelo Q in Connect.": "Responsible for the Medical Guide dataset: compiled and delivered the document with 25 simulated accredited doctors across 17 specialties, including addresses, days and hours — queried in real time by Iara via Q in Connect.",
  "Integrante da equipe de métricas e dashboards na formação inicial do grupo.": "Member of the metrics and dashboards track during the initial squad formation.",
  "Configurou inicialmente o Customer Profiles com os perfis de demonstração (Dona Maria, Seu Carlos e Dona Josefa), que permitem à Iara identificar o beneficiário pelo telefone. Responsável pelos testes integrados dos cenários de chat, voz e transbordo para o atendente. Responsável pelo Dashboard de TMA e volume.": "Initially configured Customer Profiles with demo personas (Dona Maria, Seu Carlos, Dona Josefa) enabling caller recognition. Led integrated QA across chat, voice and agent handoff, and owned the AHT & volume dashboard.",
  "Entregáveis do Projeto": "Project Deliverables",
  "Resultados de Desenvolvimento da Squad": "Squad Development Outcomes",
  "Esforço prático e entregáveis consolidados durante a construção da arquitetura no laboratório AWS Connect da Escola da Nuvem.": "Hands-on effort and consolidated deliverables built inside the Escola da Nuvem AWS Connect lab.",
  "Laboratórios Práticos AWS": "Hands-on AWS Labs",
  "Entregáveis Oficiais do Case": "Official Case Deliverables",
  "4 Áreas": "4 Tracks",
  "Atuação Técnica Integrada da Squad": "Integrated Technical Squad Execution",
  "Capacitação Profissional AWS": "AWS Professional Training",
  "Desenvolvido no Programa Escola da Nuvem": "Built in the Escola da Nuvem Program",
  "Projeto prático focado na modernização do contact center hospitalar utilizando computação em nuvem AWS, Inteligência Artificial generativa e soluções omnichannel resilientes.": "Hands-on project focused on modernizing a healthcare contact center using AWS Cloud, generative AI and resilient omnichannel solutions.",
  "Acessar Guia Médico": "Open Medical Guide",
  "Turma Piloto AWS Connect • Escola da Nuvem | Grupo 6": "AWS Connect Pilot Cohort • Escola da Nuvem | Group 6",
  "TURMA PILOTO AWS CONNECT • ESCOLA DA NUVEM | GRUPO 6": "AWS CONNECT PILOT COHORT • ESCOLA DA NUVEM | GROUP 6",
  "Apresentação do Projeto": "Project Presentation",
  "Roteiro oficial de 9 blocos e 3 demonstrações (10 minutos) para a banca examinadora.": "Official 9-block script and 3 live demos (10 minutes) for the review panel.",
  "Tempo do Pitch (Meta: 10 min)": "Pitch Timer (Goal: 10 min)",
  "TEMPO DO PITCH (META: 10 MIN)": "PITCH TIMER (GOAL: 10 MIN)",
  "Iniciar": "Start",
  "Reiniciar": "Reset",
  "Parar": "Stop",
  "Gravação Oficial": "Official Recording",
  "GRAVAÇÃO OFICIAL": "OFFICIAL RECORDING",
  "Vídeo de Apresentação da Squad Grupo 6": "Squad Group 6 Presentation Video",
  "Assistir no YouTube": "Watch on YouTube",
  "ASSISTIR NO YOUTUBE": "WATCH ON YOUTUBE",
  "Capítulos do Vídeo (Clique para pular):": "Video Chapters (Click to jump):",
  "1. O Problema da Dona Maria": "1. Dona Maria's Problem",
  "2. A Solução Iara & Lex V2": "2. Iara & Lex V2 Solution",
  "Demo 1 · Chat (Lucas)": "Demo 1 · Chat (Lucas)",
  "3. Base S3 & Q in Connect": "3. S3 Base & Q in Connect",
  "4. Telefonia & Escuta 6s": "4. Telephony & 6s Listening",
  "Demo 2 · Voz (Dona Josefa)": "Demo 2 · Voice (Dona Josefa)",
  "5. Transbordo N1 Humano": "5. Human N1 Handoff",
  "Demo 3 · Tela CCP & SAMU 192": "Demo 3 · CCP Screen & SAMU 192",
  "6. O Portal do Lucivaldo": "6. Lucivaldo's Portal",
  "7. Telemetria & Testes": "7. Telemetry & Testing",
  "8. Antes × Depois & Fim": "8. Before × After & Closing",
  "Dados, Métricas, Dashboards & QA": "Data, Metrics, Dashboards & QA",
  "Hoje, achar um médico é esperar na fila": "Today, finding a doctor means waiting in line",
  "Fila longa, tempo de espera elevado e o novo Decreto do SAC exigindo canal 24h e resolução imediata.": "Long queues, high wait times and Brazil's new SAC Decree demanding 24/7 channels and immediate resolution.",
  "Cenário Real: Dona Maria (72 anos, Curitiba)": "Real Scenario: Dona Maria (72 yrs old, Curitiba)",
  "\"Digite 1... Digite 2... Fila de espera... Anotação em papel.\"": "\"Press 1... Press 2... Wait queue... Paper notes.\"",
  "Iara: chat e voz, 24 horas, um só fluxo": "Iara: chat and voice, 24/7, a single flow",
  "Atendimento unificado no Amazon Connect com emissão de protocolo imediato (ANS RN 623) e integração com Customer Profiles.": "Unified Amazon Connect service with instant protocol numbers (ANS RN 623) and Customer Profiles integration.",
  "Visão Geral do Fluxo Connect": "Connect Flow Overview",
  "Um único fluxo conversacional atendendo chat e telefonia sem 'digite 1'.": "One conversational flow handling both chat and voice with no 'press 1' menus.",
  "Ver Demo 1 no Vídeo [02:11]": "Watch Demo 1 in Video [02:11]",
  "Ela entende do jeito que você fala": "She understands the way you naturally speak",
  "Amazon Lex V2 mapeando linguagem natural para 17 especialidades e Amazon Q in Connect com IA generativa.": "Amazon Lex V2 mapping natural language to 17 specialties plus Amazon Q in Connect generative AI.",
  "Demo 1 – Chat (Lucas agendando cardiologista)": "Demo 1 – Chat (Lucas booking a cardiologist)",
  "Vídeo · 2:11–2:44": "Video · 2:11–2:44",
  "Lucas agenda cardiologista para a avó (Dona Maria) em Curitiba. Demonstração ao vivo: intenções do Lex V2, resposta precisa da base e protocolo gerado na hora.": "Lucas books a cardiologist for his grandmother (Dona Maria) in Curitiba. Live demo: Lex V2 intents, accurate base lookup and instant protocol.",
  "A resposta vem da base do Guia Médico no S3": "Answers come straight from the S3 Medical Guide base",
  "25 médicos, 17 especialidades e 15 cidades no Amazon S3 conectados ao Amazon Q. Respostas precisas sem alucinação e com zero dados de pacientes no S3.": "25 doctors, 17 specialties and 15 cities in Amazon S3 connected to Amazon Q. Accurate answers with zero hallucination and no patient data in S3.",
  "Base Verificada no Amazon S3 (RAG)": "Verified Knowledge Base in Amazon S3 (RAG)",
  "Dra. Ana Carolina Silva e especialistas com dias, horários e endereços reais sem inventar dados.": "Dr. Ana Carolina Silva and specialists with accurate days, hours and addresses — no fabricated data.",
  "Ver Demo 2 (Voz) [04:13]": "Watch Demo 2 (Voice) [04:13]",
  "No telefone, sem menu rígido (Escuta de 6 segundos)": "By phone, no rigid menus (6-second listening window)",
  "Mesmo fluxo inteligente com voz natural em português, número falado por extenso (Seu Carlos, Belém) e escuta estendida para 6 segundos para acolher idosos.": "Same smart flow with natural voice, spoken protocol digits (Seu Carlos, Belém) and a 6-second listening window tailored for seniors.",
  "Demo 2 – Ligação Real da Dona Josefa (Recife)": "Demo 2 – Live Call from Dona Josefa (Recife)",
  "Vídeo · 4:13–6:45": "Video · 4:13–6:45",
  "Dona Josefa pede médico para dor nos ossos em Recife. A Iara agenda com o Dr. Eduardo Cavalcante de Albuquerque para quarta-feira (18/11 às 10:30), emitindo o número de agendamento 7 e protocolo oficial.": "Dona Josefa asks for a doctor for bone pain in Recife. Iara books Dr. Eduardo Cavalcante de Albuquerque for Wednesday (11/18 at 10:30), issuing booking #7 and official protocol.",
  "Arquiteto de Fluxos (chat e voz) & QA": "Flow Architect (chat & voice) & QA",
  "Ver no Vídeo [06:46]": "Watch in Video [06:46]",
  "Quando precisa de uma pessoa: contexto preservado": "When a human is needed: context is preserved",
  "Transbordo para N1 com contexto completo: protocolo, histórico e cadastro sem o cliente precisar repetir nada.": "N1 handoff with full context: protocol, history and profile so the customer never repeats themselves.",
  "Demo 3 – Transbordo em Tela Dividida (CCP)": "Demo 3 – Split-Screen Handoff (CCP)",
  "Vídeo · 7:05–8:09": "Video · 7:05–8:09",
  "Dona Josefa pergunta sobre a carteirinha e é transferida para o atendente com a conversa intacta na tela. Se o cliente disser \"dor no peito\", é orientado ao SAMU 192 e entra na fila prioritária 1.": "Dona Josefa asks about her health card and is transferred to an agent with the full chat intact. If a caller says \"chest pain\", they are guided to SAMU 192 and routed to Priority 1.",
  "Eletrônico 24h": "24/7 Digital",
  "Urgência Prioridade 1 (SAMU 192)": "Priority 1 Emergency (SAMU 192)",
  "Cancelamento 1º Nível": "Tier-1 Cancellation",
  "Nunca Repetir Informação": "Never Repeat Yourself",
  "Ver no Vídeo [08:10]": "Watch in Video [08:10]",
  "Só o necessário e com permissão": "Only what is needed, with consent",
  "Princípio da minimização de dados da LGPD (Art. 6º): sem coleta de CPF ou dados sensíveis de saúde em texto aberto.": "LGPD data minimization principle (Art. 6): no tax ID or sensitive health data collected in plaintext.",
  "Responsabilidade Compartilhada AWS": "AWS Shared Responsibility",
  "Segurança da infraestrutura pela AWS; governança de acesso e consentimento pela operadora.": "Infrastructure security by AWS; access governance and consent by the operator.",
  "Ver no Vídeo [08:41]": "Watch in Video [08:41]",
  "O gestor vê tudo em tempo real": "Managers see everything in real time",
  "Telemetria no Amazon Connect e CloudWatch com volume de atendimentos e TMA em chat e voz.": "Telemetry in Amazon Connect and CloudWatch tracking contact volume and AHT across chat and voice.",
  "Métricas e Melhoria Contínua": "Metrics & Continuous Improvement",
  "Nos testes, \"dor no peito\" caía em ortopedia. A correção gerou o caminho de urgência com prioridade máxima e SAMU 192.": "During testing, \"chest pain\" routed to orthopedics. The fix created a top-priority emergency path to SAMU 192.",
  "Ver Fechamento [09:12]": "Watch Closing [09:12]",
  "Antes × Depois: A Transformação": "Before × After: The Transformation",
  "Antes:": "Before:",
  "Menu telefônico engessado, fila de espera e anotação em papel.": "Rigid phone menu, waiting queue and paper notes.",
  "Depois:": "After:",
  "Conversa natural, protocolo na hora e consulta agendada em minutos.": "Natural conversation, instant protocol and appointment booked in minutes.",
  "Ver Squad Completo do Grupo 6": "View Full Group 6 Squad",
  "Perguntas Preparadas da Banca (Q&A de Apoio)": "Prepared Review Panel Q&A",
  "Ana Paula responde": "Ana Paula answers",
  "Por que não deixar tudo com IA generativa?": "Why not leave everything to generative AI?",
  "Triagem com regras fixas é previsível: urgência e pedido de atendente nunca dependem da IA acertar. A IA entra só na conversa sobre médicos.": "Rule-based triage is predictable: emergencies and agent requests never depend on AI guesses. AI handles only the doctor lookup conversation.",
  "Felipe responde": "Felipe answers",
  "A Iara pode inventar médico?": "Can Iara hallucinate a doctor?",
  "Ela só responde com o que vem da base no S3, e o prompt proíbe inventar médico, endereço ou horário.": "She only answers from the S3 knowledge base, and the prompt forbids inventing doctors, addresses or hours.",
  "Lucivaldo responde": "Lucivaldo answers",
  "Envia SMS de verdade?": "Does it send real SMS?",
  "Ainda não. Hoje registramos a preferência com o consentimento do cliente (LGPD). O envio por SMS e e-mail via Amazon SNS/SES é o próximo passo.": "Not yet. Today we store the preference with customer consent (LGPD). SMS and email delivery via Amazon SNS/SES is the next step.",
  "Daniel responde": "Daniel answers",
  "E se cair a Lambda ou a IA?": "What if Lambda or AI goes down?",
  "Todo erro técnico vira transferência para o atendente, nunca queda. Se o protocolo falhar, usamos o ID do contato do Amazon Connect.": "Every technical error falls back to an agent transfer — never a dropped call. If protocol generation fails, we use the Amazon Connect contact ID.",
  "Rebeca responde": "Rebeca answers",
  "Por que um fluxo só?": "Why a single flow?",
  "Mesma lógica pra chat e voz: muda só o agente de IA e o jeito de falar o protocolo. Menos manutenção e o mesmo atendimento nos dois canais.": "Same logic for chat and voice — only the AI agent and protocol speech format differ. Less maintenance and consistent service on both channels.",
  "Elizabeth responde": "Elizabeth answers",
  "Quanto o TMA cai?": "How much does AHT drop?",
  "Não temos número real, só dados de teste. A meta é que a maioria das buscas termine na Iara, e o dashboard mede isso no piloto.": "We only have test data so far, no production numbers. The goal is for most lookups to resolve with Iara, measured on the pilot dashboard.",
  "Jessie responde": "Jessie answers",
  "E se o cliente não tiver cadastro?": "What if the caller is not registered?",
  "Duas tentativas no Loop e depois o atendente confirma o cadastro. Atender quem não é beneficiário, encaminhando para o comercial, é uma evolução futura.": "Two loop attempts, then an agent verifies registration. Routing non-beneficiaries to sales is planned for a future phase.",
  "Operadora de Saúde fictícia criada para demonstração prática da jornada omnichannel de atendimento e agendamento de consultas via Amazon Connect, Amazon Lex e Amazon Q in Connect.": "Simulated healthcare provider created to demonstrate an omnichannel support and appointment-booking journey using Amazon Connect, Amazon Lex and Amazon Q in Connect.",
  "Turma Piloto | Escola da Nuvem — Grupo 6": "Pilot Cohort | Escola da Nuvem — Group 6",
  "Navegação": "Navigation",
  "Canais & Atendimento": "Channels & Support",
  "Central 0800 & Telefonia": "0800 Center & Telephony",
  "Chatbot Iara": "Iara Chatbot",
  "Guia Médico Online": "Online Medical Guide",
  "Simulação de Planos": "Plan Simulator",
  "Projeto em Equipe — Curso de Amazon Connect (Escola da Nuvem • Grupo 6)": "Team Project — Amazon Connect Course (Escola da Nuvem • Group 6)",
  "Desenvolvido por": "Developed by",
  "Lucivaldo Junior • Engenheiro de Software": "Lucivaldo Junior • Software Engineer",
  "Guia": "Guide",
  "Planos": "Plans",
  "Agendamento de Consulta": "Appointment Booking",
  "Nome Completo do Beneficiário *": "Beneficiary Full Name *",
  "CPF do Titular / Dependente *": "Primary / Dependent Tax ID *",
  "Telefone WhatsApp *": "WhatsApp Phone *",
  "Horário Desejado *": "Preferred Time *",
  "Cancelar": "Cancel",
  "Confirmar Agendamento": "Confirm Booking"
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
      if (!replacement && /^Ouvir no Vídeo \[/.test(clean)) {
        replacement = clean.replace('Ouvir no Vídeo', 'Listen in Video');
      }
      if (!replacement && /^Ver no Vídeo \[/.test(clean)) {
        replacement = clean.replace('Ver no Vídeo', 'Watch in Video');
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
