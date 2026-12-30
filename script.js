(function () {
  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    cert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
    event: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };

  const GITHUB_USER = 'bpontesleal-coder';
  const LINKS = {
    email: 'bpontesleal@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bruna-pontes-leal/',
    github: 'https://github.com/' + GITHUB_USER
  };

  const T = {
    pt: {
      nav: [['sobre', 'Sobre'], ['experiencia', 'Experiência'], ['projetos', 'Projetos'], ['evolucao', 'Evolução'], ['habilidades', 'Habilidades'], ['certificados', 'Certificados'], ['contato', 'Contato']],
      status: 'Aberta a oportunidades · híbrido ou remoto',
      role: 'Desenvolvedora de Software e Automação',
      typed: ['Desenvolvimento back-end', 'APIs REST e bancos de dados', 'Automação com IA', 'Pesquisa no LNCC'],
      lede: 'Estudante de Tecnologia da Informação e Comunicação na Faeterj Petrópolis. Desenvolvo aplicações web, APIs REST e bancos de dados na iniciação científica do LNCC e na PLG Tecnologia, startup que cofundei.',
      ctaProjects: 'Ver projetos', ctaCv: 'Ver currículo', ctaContact: 'Contato',
      chipA: ['Agora', 'Iniciação científica no LNCC'], chipB: ['Base', 'Petrópolis, RJ'],
      stats: [['LNCC', 'iniciação científica em desenvolvimento web'], ['6', 'projetos de pesquisa, inovação e web'], ['1º', 'lugar no hackathon Petrópolis Innovation 2023'], ['8,61', 'CR em Tecnologia da Informação']],
      aboutEyebrow: 'Sobre', aboutTitle: 'Quem eu sou',
      about: [
        'Sou a <strong>Bruna</strong>, de Petrópolis (RJ). Curso Tecnologia da Informação e Comunicação na Faeterj e gosto de transformar problemas reais em sistemas que funcionam.',
        'Hoje divido meu tempo entre três frentes: a <strong>iniciação científica no LNCC</strong>, onde desenvolvo a aplicação web de um projeto de pesquisa em bioeconomia; a <strong>PLG Tecnologia</strong>, startup que cofundei; e as <strong>operações de e-commerce da B2T</strong>, onde uso agentes de IA e integrações com ERP e marketplaces para automatizar rotinas.',
        'Meu caminho na tecnologia começou cedo, com um hackathon vencido no ensino médio. Desde então, venho somando projetos de inovação, competições e muito código.'
      ],
      factObjective: 'Objetivo', objective: 'Oportunidade em TI: desenvolvimento de software, automação de processos ou suporte técnico.',
      factEdu: 'Formação', edu: 'Tecnologia da Informação e Comunicação · Faeterj Petrópolis · 4º período (noturno)',
      factLang: 'Idiomas', langs: 'Português (nativo) · Inglês (intermediário, leitura técnica)',
      ghTitle: 'No GitHub', ghRepos: 'repositórios públicos', ghFollowers: 'seguidores', ghUpdated: 'última atualização',
      ghNote: 'Dados carregados ao vivo da API do GitHub', ghError: 'Não foi possível carregar os dados do GitHub agora.', ghLoading: 'Carregando dados do GitHub…',
      expEyebrow: 'Trajetória', expTitle: 'Experiência', expSub: 'Clique em cada item para ver as atividades.',
      projEyebrow: 'Portfólio', projTitle: 'Projetos', projSub: 'Pesquisa, inovação e estudos. Clique em um projeto para ver os detalhes.',
      all: 'Todos', details: 'Ver detalhes',
      evoEyebrow: 'Progressão', evoTitle: 'Linha de evolução', evoSub: 'Do primeiro hackathon à pesquisa científica: as etapas que me trouxeram até aqui.',
      step: 'Etapa', current: 'Etapa atual', next: 'Próximo objetivo',
      skillEyebrow: 'Stack', skillTitle: 'Habilidades', skillSub: 'Tecnologias e competências, com o nível de uso de cada uma.',
      levels: ['estudando', 'uso em projetos', 'uso no dia a dia'],
      certEyebrow: 'Aprendizado contínuo', certTitle: 'Certificados e participações', certSub: 'Cursos, eventos e reconhecimentos.',
      contactEyebrow: 'Contato', contactTitle: 'Vamos conversar', contactSub: 'Estou aberta a estágios, oportunidades e projetos em tecnologia. Escolha o canal que preferir.',
      copy: 'Clique para copiar', copied: 'E-mail copiado', open: 'Abrir perfil',
      locLabel: 'Localização', loc: 'Petrópolis, RJ · Brasil',
      role2: 'O que fiz', stack: 'Tecnologias',
      cvTitle: 'Currículo', cvDownload: 'Baixar PDF', cvOpen: 'Abrir em nova aba', cvNoPreview: 'Este navegador não mostra o PDF dentro da página. Use os botões abaixo para abrir ou baixar o currículo.',
      close: 'Fechar', menu: 'Abrir menu',
      footer: 'Feito com cuidado em Petrópolis, RJ.',
      themeLight: 'Ativar tema claro', themeDark: 'Ativar tema escuro'
    },
    en: {
      nav: [['sobre', 'About'], ['experiencia', 'Experience'], ['projetos', 'Projects'], ['evolucao', 'Journey'], ['habilidades', 'Skills'], ['certificados', 'Certificates'], ['contato', 'Contact']],
      status: 'Open to opportunities · hybrid or remote',
      role: 'Software and Automation Developer',
      typed: ['Back-end development', 'REST APIs and databases', 'AI automation', 'Research at LNCC'],
      lede: 'Information and Communication Technology student at Faeterj Petrópolis. I build web applications, REST APIs and databases in undergraduate research at LNCC and at PLG Tecnologia, the startup I co-founded.',
      ctaProjects: 'See projects', ctaCv: 'View résumé', ctaContact: 'Contact',
      chipA: ['Now', 'Undergraduate research at LNCC'], chipB: ['Based in', 'Petrópolis, Brazil'],
      stats: [['LNCC', 'undergraduate research in web development'], ['6', 'research, innovation and web projects'], ['1st', 'place at the Petrópolis Innovation hackathon 2023'], ['8.61', 'GPA in Information Technology (out of 10)']],
      aboutEyebrow: 'About', aboutTitle: 'Who I am',
      about: [
        "I'm <strong>Bruna</strong>, from Petrópolis, Brazil. I study Information and Communication Technology at Faeterj and I like turning real problems into systems that work.",
        'Today I split my time across three fronts: <strong>undergraduate research at LNCC</strong> (Brazil’s National Laboratory for Scientific Computing), where I build the web application for a bioeconomy research project; <strong>PLG Tecnologia</strong>, a startup I co-founded; and <strong>e-commerce operations at B2T</strong>, where I use AI agents and ERP and marketplace integrations to automate routine work.',
        'My path in tech started early, with a hackathon win in high school. Since then I’ve kept adding innovation projects, competitions and a lot of code.'
      ],
      factObjective: 'Goal', objective: 'An IT role: software development, process automation or technical support.',
      factEdu: 'Education', edu: 'Information and Communication Technology · Faeterj Petrópolis · 4th semester (evening)',
      factLang: 'Languages', langs: 'Portuguese (native) · English (intermediate, technical reading)',
      ghTitle: 'On GitHub', ghRepos: 'public repositories', ghFollowers: 'followers', ghUpdated: 'last update',
      ghNote: 'Live data from the GitHub API', ghError: 'Could not load GitHub data right now.', ghLoading: 'Loading GitHub data…',
      expEyebrow: 'Path', expTitle: 'Experience', expSub: 'Click each item to see the activities.',
      projEyebrow: 'Portfolio', projTitle: 'Projects', projSub: 'Research, innovation and study projects. Click a project for details.',
      all: 'All', details: 'See details',
      evoEyebrow: 'Progression', evoTitle: 'Journey', evoSub: 'From my first hackathon to scientific research: the steps that brought me here.',
      step: 'Step', current: 'Current step', next: 'Next goal',
      skillEyebrow: 'Stack', skillTitle: 'Skills', skillSub: 'Technologies and skills, with how much I use each one.',
      levels: ['learning', 'used in projects', 'used daily'],
      certEyebrow: 'Always learning', certTitle: 'Certificates and events', certSub: 'Courses, events and awards.',
      contactEyebrow: 'Contact', contactTitle: "Let's talk", contactSub: "I'm open to internships, job opportunities and tech projects. Pick the channel you prefer.",
      copy: 'Click to copy', copied: 'Email copied', open: 'Open profile',
      locLabel: 'Location', loc: 'Petrópolis, RJ · Brazil',
      role2: 'What I did', stack: 'Technologies',
      cvTitle: 'Résumé (in Portuguese)', cvDownload: 'Download PDF', cvOpen: 'Open in new tab', cvNoPreview: 'This browser cannot show the PDF inside the page. Use the buttons below to open or download the résumé.',
      close: 'Close', menu: 'Open menu',
      footer: 'Made with care in Petrópolis, Brazil.',
      themeLight: 'Switch to light theme', themeDark: 'Switch to dark theme'
    }
  };

  const EXP = [
    { when: { pt: 'set 2026 – atual', en: 'Sep 2026 – now' }, tag: { pt: 'Pesquisa', en: 'Research' },
      title: { pt: 'Pesquisadora de Iniciação Científica Voluntária', en: 'Volunteer Undergraduate Researcher' },
      org: 'LNCC · Laboratório Nacional de Computação Científica',
      desc: { pt: 'Projeto em bioeconomia e sustentabilidade, em parceria com UFRJ, UFPE e UFRRJ. Desenvolvo a aplicação web oficial do projeto.', en: 'Bioeconomy and sustainability project in partnership with UFRJ, UFPE and UFRRJ. I build the project’s official web application.' },
      items: { pt: ['Arquitetura da aplicação: front-end, back-end e banco de dados', 'Desenvolvimento e integração de APIs entre os componentes', 'Organização de conteúdos científicos para o ambiente digital', 'Documentação técnica e acompanhamento das etapas', 'Trabalho com pesquisadores de várias instituições'],
               en: ['Application architecture: front end, back end and database', 'Building and integrating APIs between components', 'Organizing scientific content for the web', 'Technical documentation and progress tracking', 'Working with researchers from several institutions'] } },
    { when: { pt: 'mai 2026 – atual', en: 'May 2026 – now' }, tag: { pt: 'Empreendedorismo', en: 'Startup' }, spark: true,
      title: { pt: 'Cofundadora · Desenvolvimento de Projetos e Sistemas', en: 'Co-founder · Projects and Systems Development' },
      org: 'PLG Tecnologia (startup)',
      desc: { pt: 'Startup de desenvolvimento e soluções digitais. Atuo nas definições estratégicas e nas etapas técnicas.', en: 'A digital solutions startup. I work on both strategy and the technical side.' },
      items: { pt: ['Planejamento e desenvolvimento de sistemas e aplicações web', 'Automações e integrações entre sistemas', 'Desenvolvimento e consumo de APIs', 'Modelagem e manipulação de bancos de dados (SQL)', 'Definição de requisitos e soluções técnicas'],
               en: ['Planning and building web systems and applications', 'Automations and system integrations', 'Building and consuming APIs', 'Database modeling and querying (SQL)', 'Defining requirements and technical solutions'] } },
    { when: { pt: 'jun 2023 – atual', en: 'Jun 2023 – now' }, tag: { pt: 'Profissional', en: 'Industry' },
      title: { pt: 'Analista de Operações de E-commerce', en: 'E-commerce Operations Analyst' },
      org: 'B2T Comércio Importação e Exportação',
      desc: { pt: 'Gestão e otimização das operações de e-commerce com ERP, marketplaces e ferramentas de IA.', en: 'Running and improving e-commerce operations with ERP, marketplaces and AI tools.' },
      items: { pt: ['Agentes de IA e engenharia de prompt para criar e atualizar anúncios: de 35 para 10 minutos por anúncio', 'Mais de 4 fluxos entre ERP, marketplaces e setores internos redesenhados, sem retrabalho manual', 'Gestão de SKUs no ERP e em 7 marketplaces: preço, estoque e cadastro consistentes', 'Análise de indicadores e resolução de problemas de sistemas e integrações', 'Ponte entre as áreas comercial, operacional e de TI, traduzindo necessidades em requisitos'],
               en: ['AI agents and prompt engineering to create and update listings: from 35 to 10 minutes per listing', 'Redesigned 4+ workflows across ERP, marketplaces and internal teams, removing manual rework', 'SKU management across the ERP and 7 marketplaces: consistent pricing, stock and product data', 'Analyzing metrics and troubleshooting systems and integrations', 'Bridging sales, operations and IT, turning business needs into requirements'] } }
  ];

  const PROJ = [
    { id: 'lncc', cat: 'pesquisa', year: '2026', featured: true, status: { pt: 'Em desenvolvimento', en: 'In progress' },
      title: { pt: 'Plataforma web de pesquisa em bioeconomia', en: 'Bioeconomy research web platform' },
      short: { pt: 'Aplicação web oficial de um projeto de pesquisa do LNCC com UFRJ, UFPE e UFRRJ: site público, API REST, banco de dados e painel para a equipe cadastrar conteúdos.', en: 'Official web application for an LNCC research project with UFRJ, UFPE and UFRRJ: public site, REST API, database and a panel for the team to manage content.' },
      tech: ['HTML/CSS/JS', 'Node.js', 'TypeScript', 'NestJS', 'PostgreSQL'],
      what: { pt: ['Levantamento de requisitos e modelagem do banco de dados', 'Arquitetura em camadas: frontend, API REST e persistência', 'Backend com NestJS e TypeORM, com migrations versionadas', 'Documentação técnica e registro de decisões'], en: ['Requirements gathering and database modeling', 'Layered architecture: front end, REST API and persistence', 'NestJS and TypeORM back end with versioned migrations', 'Technical documentation and decision log'] },
      links: [] },
    { id: 'enertrix', cat: 'inovacao', year: '2026', highlight: { pt: 'Competidora no Energy Summit 2026', en: 'Competitor at Energy Summit 2026' },
      title: { pt: 'Enertrix', en: 'Enertrix' },
      short: { pt: 'Plataforma para gestão inteligente de energia distribuída: monitoramento, análise de dados e apoio à decisão.', en: 'A platform for smarter distributed-energy management: monitoring, data analysis and decision support.' },
      tech: ['Arquitetura de software', 'Análise de dados', 'Pitch'],
      what: { pt: ['Definição do problema e proposta de valor', 'Desenvolvido com a PLG Tecnologia', 'Desenho da arquitetura e modelagem de funcionalidades', 'Construção do pitch e apresentação para especialistas do setor', 'Trabalho em equipe com metodologia de inovação (Ideathon Quintessa)'], en: ['Problem definition and value proposition', 'Built with PLG Tecnologia', 'Architecture design and feature modeling', 'Pitch and presentation to energy-sector experts', 'Teamwork using an innovation methodology (Quintessa Ideathon)'] },
      links: [] },
    { id: 'renovalixo', cat: 'inovacao', year: '2023', highlight: { pt: '1º lugar entre equipes de 11 escolas', en: '1st place among teams from 11 schools' },
      title: { pt: 'RenovaLixo', en: 'RenovaLixo' },
      short: { pt: 'Protótipo vencedor do hackathon Petrópolis Innovation, com soluções para desafios reais do município.', en: 'Winning prototype at the Petrópolis Innovation hackathon, tackling real challenges in the city.' },
      tech: ['Design Thinking', 'Prototipação'],
      what: { pt: ['Hackathon promovido pela SOS Serra e pela JA Rio de Janeiro', 'Projeto desenvolvido com Design Thinking', 'A vitória levou a equipe ao Findinexa Brasil, fórum internacional de empreendedorismo jovem'], en: ['Hackathon run by SOS Serra and JA Rio de Janeiro', 'Built using Design Thinking', 'The win took the team to Findinexa Brasil, an international youth entrepreneurship forum'] },
      links: [] },
    { id: 'studyflow', cat: 'web', year: '2026', status: { pt: 'Em desenvolvimento', en: 'In progress' },
      title: { pt: 'StudyFlow', en: 'StudyFlow' },
      short: { pt: 'Um painel inteligente para estudantes organizarem a rotina acadêmica: objetivos de estudo com prazos, status e acompanhamento do progresso.', en: 'A smart dashboard for students to organize their academic routine: study goals with deadlines, status and progress tracking.' },
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'localStorage'],
      what: { pt: ['Cadastro, edição e exclusão de objetivos de estudo, com confirmação', 'Filtro por status e busca por texto', 'Resumo com totais por status e taxa de conclusão', 'Dados salvos no navegador e sincronizados entre abas', 'Componentes React tipados com TypeScript'], en: ['Creating, editing and deleting study goals, with confirmation', 'Status filter and text search', 'Summary with totals by status and completion rate', 'Data saved in the browser and synced across tabs', 'React components typed with TypeScript'] },
      links: [['Demo', 'https://bpontesleal-coder.github.io/Study-Flow/'], ['GitHub', LINKS.github + '/Study-Flow']] },
    { id: 'pedidos', cat: 'web', year: '2026',
      title: { pt: 'Mini sistema de pedidos', en: 'Mini ordering system' },
      short: { pt: 'Simulação de e-commerce com carrinho, cálculo automático do total e dados salvos no navegador.', en: 'An e-commerce simulation with a cart, automatic totals and data saved in the browser.' },
      tech: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
      what: { pt: ['Adição e remoção de itens no carrinho', 'Cálculo automático do total', 'Persistência dos dados com localStorage', 'Manipulação do DOM e organização do código'], en: ['Adding and removing cart items', 'Automatic total calculation', 'Data persistence with localStorage', 'DOM manipulation and code organization'] },
      links: [['Demo', 'https://bpontesleal-coder.github.io/mini-sistema-pedidos/'], ['GitHub', LINKS.github + '/mini-sistema-pedidos']] },
    { id: 'beecrowd', cat: 'web', year: '2025 – 2026',
      title: { pt: 'Exercícios Beecrowd', en: 'Beecrowd exercises' },
      short: { pt: 'Repositório com problemas de lógica e programação resolvidos em C++.', en: 'A repository of logic and programming problems solved in C++.' },
      tech: ['C++'],
      what: { pt: ['Prática de lógica, estruturas de repetição e seleção', 'Manipulação de strings e matrizes', 'Problemas validados pelo juiz online do beecrowd'], en: ['Logic, loops and conditionals', 'String and matrix manipulation', 'Problems checked by the beecrowd online judge'] },
      links: [['GitHub', LINKS.github + '/Beecrowd-exercicios']] }
  ];
  const PROJ_CATS = { pesquisa: { pt: 'Pesquisa', en: 'Research' }, inovacao: { pt: 'Inovação', en: 'Innovation' }, web: { pt: 'Web e estudos', en: 'Web and study' } };

  const STEPS = [
    { when: '2023', title: { pt: 'Primeiro hackathon, primeiro lugar', en: 'First hackathon, first place' },
      text: { pt: 'Com o RenovaLixo, minha equipe venceu o Petrópolis Innovation entre equipes de 11 escolas e foi ao Findinexa Brasil.', en: 'With RenovaLixo, my team won Petrópolis Innovation among teams from 11 schools and went on to Findinexa Brasil.' } },
    { when: { pt: 'jun 2023', en: 'Jun 2023' }, title: { pt: 'Tecnologia no dia a dia do trabalho', en: 'Technology at work' },
      text: { pt: 'Na B2T, comecei nas operações de e-commerce e passei a automatizar rotinas com ERP, marketplaces e, depois, agentes de IA.', en: 'At B2T I started in e-commerce operations and began automating routines with ERP, marketplaces and, later, AI agents.' } },
    { when: '2025 – 2026', title: { pt: 'Graduação e fundamentos', en: 'College and fundamentals' },
      text: { pt: 'Na Faeterj, a base em programação, redes e sistemas, somada à prática em C++ no beecrowd e aos cursos da Cisco Networking Academy.', en: 'At Faeterj: a foundation in programming, networks and systems, plus C++ practice on beecrowd and Cisco Networking Academy courses.' } },
    { when: '2026', title: { pt: 'Inovação em energia', en: 'Innovation in energy' },
      text: { pt: 'Ideathon da Quintessa e competição no Energy Summit 2026 com a Enertrix, plataforma de gestão de energia distribuída.', en: 'Quintessa Ideathon and the Energy Summit 2026 competition with Enertrix, a distributed-energy management platform.' } },
    { when: { pt: 'mai 2026', en: 'May 2026' }, title: { pt: 'Cofundadora da PLG Tecnologia', en: 'Co-founder of PLG Tecnologia' },
      text: { pt: 'Startup de soluções digitais, onde atuo do planejamento ao desenvolvimento de sistemas, APIs e integrações.', en: 'A digital solutions startup where I work from planning to building systems, APIs and integrations.' } },
    { when: { pt: 'set 2026', en: 'Sep 2026' }, current: true, title: { pt: 'Iniciação científica no LNCC', en: 'Undergraduate research at LNCC' },
      text: { pt: 'Desenvolvo a aplicação web de um projeto de pesquisa em bioeconomia, do levantamento de requisitos ao backend com NestJS e PostgreSQL.', en: 'I build the web application for a bioeconomy research project, from requirements to a NestJS and PostgreSQL back end.' } },
    { next: true, title: { pt: 'Oportunidade em TI', en: 'An IT role' },
      text: { pt: 'Aplicar o que construí em produtos reais, em desenvolvimento de software, automação de processos ou suporte técnico.', en: 'Bring what I have built to real products, in software development, process automation or technical support.' } }
  ];

  const CERTS = [
    { year: '2026', type: 'event', title: { pt: 'Energy Summit 2026', en: 'Energy Summit 2026' }, org: { pt: 'Competidora pela Enertrix · Rio de Janeiro', en: 'Competitor with Enertrix · Rio de Janeiro' } },
    { year: '2026', type: 'cert', title: { pt: 'Ideathon: Energia, tecnologia e sustentabilidade', en: 'Ideathon: Energy, technology and sustainability' }, org: { pt: 'Quintessa', en: 'Quintessa' } },
    { year: '2026', type: 'cert', title: { pt: 'Conceitos Básicos de Redes', en: 'Networking Basics' }, org: { pt: 'Cisco Networking Academy', en: 'Cisco Networking Academy' } },
    { year: '2025 – 2026', type: 'cert', title: { pt: 'English for IT 1 e 2', en: 'English for IT 1 and 2' }, org: { pt: 'Cisco Networking Academy', en: 'Cisco Networking Academy' } },
    { year: '2026', type: 'award', title: { pt: 'Redação do ENEM selecionada para pesquisa', en: 'ENEM essay selected for research' }, org: { pt: 'INEP em parceria com o CEBRAP · nota 940', en: 'INEP with CEBRAP · score 940/1000' } },
    { year: '2026', type: 'event', title: { pt: 'Seminário em Arquiteturas e Protocolos Computacionais', en: 'Seminar on Computer Architectures and Protocols' }, org: { pt: 'Faeterj Petrópolis', en: 'Faeterj Petrópolis' } },
    { year: '2026', type: 'cert', title: { pt: 'Programação em C, C++, Python, Java e C#', en: 'Programming in C, C++, Python, Java and C#' }, org: { pt: 'Prof. Nelio Alves · em andamento', en: 'Prof. Nelio Alves · in progress' } },
    { year: '2023', type: 'award', title: { pt: '1º lugar · Petrópolis Innovation', en: '1st place · Petrópolis Innovation' }, org: { pt: 'SOS Serra e JA Rio de Janeiro', en: 'SOS Serra and JA Rio de Janeiro' } },
    { year: '2023', type: 'event', title: { pt: 'Findinexa Brasil', en: 'Findinexa Brasil' }, org: { pt: 'Fórum internacional de empreendedorismo jovem', en: 'International youth entrepreneurship forum' } },
    { type: 'cert', title: { pt: 'Imersão Engenharia de Software: Dev na Era da IA', en: 'Software Engineering Immersion: Developing in the AI Era' }, org: 'Alura e Google for Startups' },
    { type: 'cert', title: { pt: 'Algoritmos e Programação Orientada a Objetos com Swift', en: 'Algorithms and Object-Oriented Programming with Swift' }, org: 'Instituto de Pesquisas ELDORADO' }
  ];
  const CERT_TYPES = {
    cert: { name: { pt: 'Certificados', en: 'Certificates' }, icon: 'cert' },
    event: { name: { pt: 'Eventos', en: 'Events' }, icon: 'event' },
    award: { name: { pt: 'Reconhecimentos', en: 'Awards' }, icon: 'trophy' }
  };

  const SKILLS = [
    { id: 'lang', name: { pt: 'Linguagens', en: 'Languages' }, desc: { pt: 'Base de programação usada na faculdade e nos projetos.', en: 'Programming foundations from college and projects.' },
      items: [['Java', 2], ['Python', 2], ['JavaScript', 2], ['SQL', 3], ['TypeScript', 1], ['C++', 2], ['C', 1], ['C#', 1], ['HTML e CSS', 2], ['Swift', 1]] },
    { id: 'data', name: { pt: 'Dados e APIs', en: 'Data and APIs' }, desc: { pt: 'Persistência, integração e comunicação entre sistemas.', en: 'Persistence, integration and communication between systems.' },
      items: [['SQL', 3], ['PostgreSQL', 2], ['Modelagem de dados', 2], ['Estruturas de dados', 1], ['APIs REST', 2], ['Integração de sistemas', 3], ['Node.js e NestJS', 1]] },
    { id: 'ai', name: { pt: 'IA e automação', en: 'AI and automation' }, desc: { pt: 'Uso diário no trabalho para automatizar rotinas.', en: 'Used daily at work to automate routines.' },
      items: [['LLMs', 3], ['Agentes de IA', 3], ['Engenharia de prompt', 3], ['Automação de processos', 3]] },
    { id: 'infra', name: { pt: 'Sistemas e infraestrutura', en: 'Systems and infrastructure' }, desc: { pt: 'Ambientes, hardware e sistemas de gestão.', en: 'Environments, hardware and business systems.' },
      items: [['Linux', 2], ['Hardware', 2], ['Redes (Cisco)', 1], ['ERP', 3], ['Marketplaces', 3], ['Git e GitHub', 2]] },
    { id: 'soft', name: { pt: 'Competências pessoais', en: 'Soft skills' }, desc: { pt: 'O que trago para o time além do código.', en: 'What I bring to a team beyond code.' },
      items: [['Pensamento analítico', 3], ['Resolução de problemas', 3], ['Trabalho em equipe', 3], ['Apresentações técnicas', 2], ['Gestão de projetos', 2]] }
  ];

  const LANG_COLORS = { JavaScript: '#F1E05A', TypeScript: '#3178C6', HTML: '#E34C26', CSS: '#663399', 'C++': '#F34B7D', C: '#555555', Java: '#B07219', Python: '#3572A5', 'C#': '#178600' };

  let lang = 'pt';
  let projFilter = 'all';
  let certFilter = 'all';
  let skillTab = 'lang';
  const openExp = new Set([0]);
  let lastFocus = null;

  function readStored(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível: segue sem lembrar a escolha */ }
  }

  const storedLang = readStored('bpl-lang');
  if (storedLang === 'pt' || storedLang === 'en') lang = storedLang;

  const L = o => (o && typeof o === 'object' && 'pt' in o) ? o[lang] : o;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function head(eyebrow, title, sub) {
    return `<div class="section__head reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>`;
  }

  function heroHtml(t) {
    return `
      <section class="hero" id="inicio">
        <div class="container">
          <div class="hero__grid">
            <div>
              <span class="status"><span class="status__dot"></span>${t.status}</span>
              <h1>Bruna <span>Pontes Leal</span></h1>
              <p class="typed" aria-label="${esc(t.typed.join(', '))}"><span id="typed" aria-hidden="true"></span><span class="typed__cursor" aria-hidden="true"></span></p>
              <p class="hero__lede">${t.lede}</p>
              <div class="techs hero__techs">${['Java', 'Python', 'JavaScript', 'Node.js', 'SQL', 'APIs REST', 'Git'].map(x => `<span>${x}</span>`).join('')}</div>
              <div class="hero__actions">
                <a class="btn btn--primary" href="#projetos">${t.ctaProjects} ${ICON.down}</a>
                <button class="btn" type="button" data-action="cv">${ICON.doc} ${t.ctaCv}</button>
                <a class="btn" href="#contato">${ICON.mail} ${t.ctaContact}</a>
              </div>
            </div>
            <div class="portrait">
              <div class="portrait__frame"><img class="portrait__img" src="foto.jpg" alt="Foto de Bruna Pontes Leal" width="460" height="460"></div>
              <div class="portrait__chip portrait__chip--a"><b>${t.chipA[0]}</b>${t.chipA[1]}</div>
              <div class="portrait__chip portrait__chip--b"><b>${t.chipB[0]}</b>${t.chipB[1]}</div>
            </div>
          </div>
          <div class="stats">
            ${t.stats.map(([v, l]) => `<div class="stat reveal"><div class="stat__value" data-count="${esc(v)}">${v}</div><div class="stat__label">${l}</div></div>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function aboutHtml(t) {
    return `
      <section class="section" id="sobre">
        <div class="container">
          ${head(t.aboutEyebrow, t.aboutTitle)}
          <div class="about">
            <div class="reveal">
              <div class="about__text">${t.about.map(p => `<p>${p}</p>`).join('')}</div>
              <dl class="facts">
                <div class="fact"><dt>${t.factObjective}</dt><dd>${t.objective}</dd></div>
                <div class="fact"><dt>${t.factEdu}</dt><dd>${t.edu}</dd></div>
                <div class="fact"><dt>${t.factLang}</dt><dd>${t.langs}</dd></div>
              </dl>
            </div>
            <div class="panel gh spot reveal" id="github">
              <div class="gh__head"><h3>${t.ghTitle}</h3><a class="btn btn--small" href="${LINKS.github}" target="_blank" rel="noopener">${ICON.ext} ${GITHUB_USER}</a></div>
              <div id="ghBody"><p class="gh__note">${t.ghLoading}</p></div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function expHtml(t) {
    return `
      <section class="section" id="experiencia">
        <div class="container">
          ${head(t.expEyebrow, t.expTitle, t.expSub)}
          <div class="exp">
            ${EXP.map((e, i) => `
              <div class="panel exp__item spot reveal ${openExp.has(i) ? 'is-open' : ''}">
                <button class="exp__btn" type="button" data-exp="${i}" aria-expanded="${openExp.has(i)}">
                  <span class="exp__when">${L(e.when)}</span>
                  <span><span class="tag ${e.spark ? 'tag--spark' : ''}">${L(e.tag)}</span><span class="exp__title" style="display:block;margin-top:8px">${L(e.title)}</span><span class="exp__org">${e.org}</span></span>
                  <span class="exp__icon">${ICON.plus}</span>
                </button>
                <div class="exp__body"><div class="exp__inner"><div class="exp__content"><p>${L(e.desc)}</p><ul>${L(e.items).map(x => `<li>${x}</li>`).join('')}</ul></div></div></div>
              </div>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function projectsHtml(t) {
    const counts = PROJ.reduce((acc, p) => (acc[p.cat] = (acc[p.cat] || 0) + 1, acc), {});
    const visible = PROJ.filter(p => projFilter === 'all' || p.cat === projFilter);
    return `
      <section class="section" id="projetos">
        <div class="container">
          ${head(t.projEyebrow, t.projTitle, t.projSub)}
          <div class="filters" role="group">
            ${filterBtn('proj', 'all', t.all, PROJ.length, projFilter)}
            ${Object.keys(PROJ_CATS).map(k => filterBtn('proj', k, L(PROJ_CATS[k]), counts[k] || 0, projFilter)).join('')}
          </div>
          <div class="projects">
            ${visible.map(p => `
              <button class="panel project spot reveal ${p.featured && projFilter === 'all' ? 'project--featured' : ''}" type="button" data-project="${p.id}">
                <span class="project__top"><span class="tag">${L(PROJ_CATS[p.cat])}</span><span class="project__year">${p.year}</span></span>
                <h3>${L(p.title)}</h3>
                ${p.status ? `<span class="project__hl">● ${L(p.status)}</span>` : ''}
                ${p.highlight ? `<span class="project__hl">${L(p.highlight)}</span>` : ''}
                <p>${L(p.short)}</p>
                <span class="techs">${p.tech.map(x => `<span>${x}</span>`).join('')}</span>
                <span class="project__more">${t.details} ${ICON.arrow}</span>
              </button>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function stepsHtml(t) {
    let n = 0;
    return `
      <section class="section" id="evolucao">
        <div class="container">
          ${head(t.evoEyebrow, t.evoTitle, t.evoSub)}
          <div class="timeline" id="timeline">
            <span class="timeline__track"></span><span class="timeline__fill" id="timelineFill"></span>
            ${STEPS.map(s => {
              const label = s.next ? t.next : s.current ? t.current : `${t.step} ${String(++n).padStart(2, '0')}`;
              if (s.current) n++;
              return `
              <article class="panel step spot reveal ${s.current ? 'step--current' : ''} ${s.next ? 'step--next' : ''}">
                <div class="step__meta"><b>${label}</b>${s.when ? `<span>${L(s.when)}</span>` : ''}</div>
                <h3>${L(s.title)}</h3>
                <p>${L(s.text)}</p>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>`;
  }

  function skillsHtml(t) {
    const group = SKILLS.find(s => s.id === skillTab);
    return `
      <section class="section" id="habilidades">
        <div class="container">
          ${head(t.skillEyebrow, t.skillTitle, t.skillSub)}
          <div class="skills reveal">
            <div class="panel skills__tabs" role="tablist">
              ${SKILLS.map(s => `<button class="skills__tab ${s.id === skillTab ? 'is-active' : ''}" type="button" role="tab" aria-selected="${s.id === skillTab}" data-skill="${s.id}">${L(s.name)} <span>${s.items.length}</span></button>`).join('')}
            </div>
            <div class="panel skills__panel" role="tabpanel">
              <h3>${L(group.name)}</h3>
              <p>${L(group.desc)}</p>
              <ul class="levels">
                ${group.items.map(([name, level]) => `
                  <li>
                    <div class="level__name">${name}<small>${t.levels[level - 1]}</small></div>
                    <div class="level__bar"><span data-level="${level}"></span></div>
                  </li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>`;
  }

  function certsHtml(t) {
    const counts = CERTS.reduce((acc, c) => (acc[c.type] = (acc[c.type] || 0) + 1, acc), {});
    const visible = CERTS.filter(c => certFilter === 'all' || c.type === certFilter);
    return `
      <section class="section" id="certificados">
        <div class="container">
          ${head(t.certEyebrow, t.certTitle, t.certSub)}
          <div class="filters" role="group">
            ${filterBtn('cert', 'all', t.all, CERTS.length, certFilter)}
            ${Object.keys(CERT_TYPES).map(k => filterBtn('cert', k, L(CERT_TYPES[k].name), counts[k] || 0, certFilter)).join('')}
          </div>
          <div class="certs">
            ${visible.map(c => `
              <div class="panel cert spot reveal ${c.type === 'award' ? 'cert--award' : ''}">
                <span class="cert__icon">${ICON[CERT_TYPES[c.type].icon]}</span>
                <div>${c.year ? `<span class="cert__year">${c.year}</span>` : ''}<h3>${L(c.title)}</h3><p>${L(c.org)}</p></div>
              </div>`).join('')}
          </div>
        </div>
      </section>`;
  }

  function contactHtml(t) {
    return `
      <section class="section" id="contato">
        <div class="container">
          ${head(t.contactEyebrow, t.contactTitle, t.contactSub)}
          <div class="contact">
            <button class="panel contact__card spot reveal" type="button" data-action="copy"><small>E-mail</small><strong>${LINKS.email}</strong><span>${t.copy}</span></button>
            <a class="panel contact__card spot reveal" href="${LINKS.linkedin}" target="_blank" rel="noopener"><small>LinkedIn</small><strong>bruna-pontes-leal</strong><span>${t.open}</span></a>
            <a class="panel contact__card spot reveal" href="${LINKS.github}" target="_blank" rel="noopener"><small>GitHub</small><strong>${GITHUB_USER}</strong><span>${t.open}</span></a>
            <div class="panel contact__card reveal"><small>${t.locLabel}</small><strong>${t.loc}</strong></div>
          </div>
        </div>
      </section>`;
  }

  function filterBtn(group, key, label, count, current) {
    return `<button class="chip ${key === current ? 'is-active' : ''}" type="button" aria-pressed="${key === current}" data-filter="${group}" data-key="${key}">${label}<span>${count}</span></button>`;
  }

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.getElementById('langBtn').textContent = lang === 'pt' ? 'EN' : 'PT';
    document.getElementById('menuBtn').innerHTML = ICON.menu;
    document.getElementById('menuBtn').setAttribute('aria-label', t.menu);
    document.getElementById('footerText').textContent = t.footer;
    document.getElementById('nav').innerHTML = t.nav.map(([id, label]) => `<a href="#${id}" data-nav="${id}">${label}</a>`).join('');
    document.getElementById('conteudo').innerHTML =
      heroHtml(t) + aboutHtml(t) + expHtml(t) + projectsHtml(t) + stepsHtml(t) + skillsHtml(t) + certsHtml(t) + contactHtml(t);
    updateThemeBtn();
    observeReveal();
    observeNav();
    startTyping();
    renderGithub();
    updateScroll();
  }

  /* Pequenas atualizações re-renderizam a página; a posição de rolagem é mantida */
  function rerender() {
    const y = window.scrollY;
    render();
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    fillLevels();
    window.scrollTo(0, y);
  }

  let typingTimer = null;
  function startTyping() {
    clearTimeout(typingTimer);
    const el = document.getElementById('typed');
    const words = T[lang].typed;
    if (reducedMotion) { el.textContent = words[0]; return; }
    let word = 0, chars = 0, deleting = false;
    (function tick() {
      const current = words[word];
      chars += deleting ? -1 : 1;
      el.textContent = current.slice(0, chars);
      let delay = deleting ? 40 : 80;
      if (!deleting && chars === current.length) { deleting = true; delay = 1600; }
      else if (deleting && chars === 0) { deleting = false; word = (word + 1) % words.length; delay = 300; }
      typingTimer = setTimeout(tick, delay);
    })();
  }

  let revealObserver = null;
  function observeReveal() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count]').forEach(countUp);
        if (entry.target.classList.contains('stat')) countUp(entry.target.querySelector('[data-count]'));
        if (entry.target.classList.contains('skills')) fillLevels();
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // Anima a parte numérica de valores como "8,61", "3+" e "1º", mantendo o restante do texto.
  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';
    const raw = el.dataset.count;
    const match = raw.match(/[\d.,]+/);
    if (!match || reducedMotion) return;
    const separator = match[0].includes(',') ? ',' : '.';
    const decimals = (match[0].split(/[.,]/)[1] || '').length;
    const target = parseFloat(match[0].replace(',', '.'));
    const start = performance.now();
    const duration = 1200;
    (function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = (target * eased).toFixed(decimals).replace('.', separator);
      el.textContent = raw.replace(match[0], value);
      if (progress < 1) requestAnimationFrame(frame);
    })(start);
  }

  function fillLevels() {
    document.querySelectorAll('.level__bar span').forEach(bar => {
      bar.style.width = (Number(bar.dataset.level) / 3 * 100) + '%';
    });
  }

  let navObserver = null;
  function observeNav() {
    if (navObserver) navObserver.disconnect();
    const links = document.querySelectorAll('[data-nav]');
    navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-active', a.dataset.nav === entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    T[lang].nav.forEach(([id]) => { const s = document.getElementById(id); if (s) navObserver.observe(s); });
  }

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('progress').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

    const timeline = document.getElementById('timeline');
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const reference = window.innerHeight * 0.6;
    const ratio = Math.max(0, Math.min(1, (reference - rect.top) / rect.height));
    document.getElementById('timelineFill').style.transform = `scaleY(${ratio})`;
    timeline.querySelectorAll('.step').forEach(step => {
      const top = step.getBoundingClientRect().top - rect.top + 26;
      step.classList.toggle('is-reached', top <= ratio * rect.height);
    });
  }

  /* GitHub: perfil, repositórios e linguagens, guardados por 1 hora para não esgotar o limite da API */
  async function loadGithub() {
    const cacheKey = 'bpl-github';
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && Date.now() - cached.time < 3600000) return cached.data;
    } catch (e) { /* sem cache disponível */ }

    const api = path => fetch('https://api.github.com' + path).then(r => {
      if (!r.ok) throw new Error('GitHub ' + r.status);
      return r.json();
    });
    const [user, repos] = await Promise.all([api('/users/' + GITHUB_USER), api('/users/' + GITHUB_USER + '/repos?per_page=100')]);
    const own = repos.filter(r => !r.fork);
    const languages = await Promise.all(own.map(r => api(`/repos/${GITHUB_USER}/${r.name}/languages`)));
    const totals = {};
    languages.forEach(l => Object.entries(l).forEach(([name, bytes]) => { totals[name] = (totals[name] || 0) + bytes; }));
    const updated = own.map(r => r.pushed_at).sort().pop();
    const data = { repos: user.public_repos, followers: user.followers, updated, totals };
    try { sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), data })); } catch (e) { /* segue sem cache */ }
    return data;
  }

  let githubData = null;
  async function renderGithub() {
    const t = T[lang];
    const body = document.getElementById('ghBody');
    try {
      githubData = githubData || await loadGithub();
    } catch (e) {
      body.innerHTML = `<p class="gh__note">${t.ghError}</p>`;
      return;
    }
    const total = Object.values(githubData.totals).reduce((a, b) => a + b, 0) || 1;
    const langs = Object.entries(githubData.totals).sort((a, b) => b[1] - a[1]).slice(0, 5)
      .map(([name, bytes]) => ({ name, pct: bytes / total * 100, color: LANG_COLORS[name] || '#8EA6A0' }));
    const date = githubData.updated ? new Date(githubData.updated).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { day: '2-digit', month: 'short' }) : '–';
    body.innerHTML = `
      <div class="gh__bar">${langs.map(l => `<span data-width="${l.pct}" style="background:${l.color}" title="${esc(l.name)}"></span>`).join('')}</div>
      <ul class="gh__langs">${langs.map(l => `<li><i style="background:${l.color}"></i>${esc(l.name)}<b>${l.pct.toFixed(1).replace('.', lang === 'pt' ? ',' : '.')}%</b></li>`).join('')}</ul>
      <div class="gh__nums">
        <div><strong>${githubData.repos}</strong><span>${t.ghRepos}</span></div>
        <div><strong>${githubData.followers}</strong><span>${t.ghFollowers}</span></div>
        <div><strong>${date}</strong><span>${t.ghUpdated}</span></div>
      </div>
      <p class="gh__note">${t.ghNote}</p>`;
    requestAnimationFrame(() => body.querySelectorAll('[data-width]').forEach(s => { s.style.width = s.dataset.width + '%'; }));
  }

  /* Modal */
  const CV_FILE = 'curriculo-bruna-pontes-leal.pdf';
  const modal = document.getElementById('modal');
  const modalBox = document.getElementById('modalBox');

  function openModal(html, wide) {
    lastFocus = document.activeElement;
    modalBox.className = 'modal__box' + (wide ? ' modal__box--wide' : '');
    modalBox.innerHTML = `<button class="icon-btn modal__close" type="button" data-action="close" aria-label="${T[lang].close}">${ICON.close}</button>` + html;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modalBox.querySelector('.modal__close').focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function projectModal(id) {
    const t = T[lang];
    const p = PROJ.find(x => x.id === id);
    openModal(`
      <span class="tag">${L(PROJ_CATS[p.cat])} · ${p.year}</span>
      <h3 id="modalTitle">${L(p.title)}</h3>
      <p class="modal__lead">${L(p.short)}</p>
      <h4>${t.role2}</h4>
      <ul>${L(p.what).map(x => `<li>${x}</li>`).join('')}</ul>
      <h4>${t.stack}</h4>
      <div class="techs">${p.tech.map(x => `<span>${x}</span>`).join('')}</div>
      ${p.links.length ? `<div class="modal__links">${p.links.map(([label, href]) => `<a class="btn btn--primary btn--small" href="${href}" target="_blank" rel="noopener">${label} ${ICON.ext}</a>`).join('')}</div>` : ''}`);
  }

  function cvModal() {
    const t = T[lang];
    openModal(`
      <span class="tag">${t.cvTitle}</span>
      <h3 id="modalTitle">Bruna Pontes Leal</h3>
      ${navigator.pdfViewerEnabled ? `<iframe class="cv__frame" src="${CV_FILE}" title="${t.cvTitle}"></iframe>` : `<p class="modal__lead">${t.cvNoPreview}</p>`}
      <div class="modal__links">
        <a class="btn btn--primary btn--small" href="${CV_FILE}" download>${ICON.down} ${t.cvDownload}</a>
        <a class="btn btn--small" href="${CV_FILE}" target="_blank" rel="noopener">${ICON.ext} ${t.cvOpen}</a>
      </div>`, true);
  }

  /* Tema */
  function currentTheme() {
    return document.documentElement.dataset.theme;
  }
  function updateThemeBtn() {
    const btn = document.getElementById('themeBtn');
    const dark = currentTheme() === 'dark';
    btn.innerHTML = dark ? ICON.sun : ICON.moon;
    btn.setAttribute('aria-label', dark ? T[lang].themeLight : T[lang].themeDark);
  }
  const storedTheme = readStored('bpl-theme');
  document.documentElement.dataset.theme = storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  function toast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('is-visible');
    setTimeout(() => el.classList.remove('is-visible'), 2200);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      toast(T[lang].copied);
    } catch (e) {
      window.location.href = 'mailto:' + LINKS.email;
    }
  }

  /* Eventos */
  document.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target) {
      if (event.target === modal) closeModal();
      return;
    }
    const { action, exp, project, filter, key, skill } = target.dataset;

    if (action === 'cv') cvModal();
    else if (action === 'close') closeModal();
    else if (action === 'copy') copyEmail();
    else if (project) projectModal(project);
    else if (exp !== undefined) {
      const i = Number(exp);
      openExp.has(i) ? openExp.delete(i) : openExp.add(i);
      const item = target.closest('.exp__item');
      item.classList.toggle('is-open', openExp.has(i));
      target.setAttribute('aria-expanded', openExp.has(i));
    } else if (filter === 'proj') { projFilter = key; rerender(); }
    else if (filter === 'cert') { certFilter = key; rerender(); }
    else if (skill) { skillTab = skill; rerender(); }
    else if (target.id === 'langBtn') { lang = lang === 'pt' ? 'en' : 'pt'; store('bpl-lang', lang); rerender(); }
    else if (target.id === 'themeBtn') {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store('bpl-theme', next);
      updateThemeBtn();
    } else if (target.id === 'menuBtn') {
      const nav = document.getElementById('nav');
      const open = nav.classList.toggle('is-open');
      target.setAttribute('aria-expanded', open);
    } else if (target.dataset.nav) {
      document.getElementById('nav').classList.remove('is-open');
      document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // Luz que acompanha o cursor nos cartões
  document.addEventListener('pointermove', event => {
    const card = event.target.closest('.spot');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
  });

  let scrollPending = false;
  window.addEventListener('scroll', () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => { updateScroll(); scrollPending = false; });
  }, { passive: true });
  window.addEventListener('resize', updateScroll);

  document.getElementById('year').textContent = new Date().getFullYear();
  render();

  // O conteúdo é criado por JavaScript, então o navegador não encontra a âncora (#secao) sozinho no carregamento.
  if (location.hash) {
    const section = document.getElementById(location.hash.slice(1));
    if (section) section.scrollIntoView();
  }
})();
