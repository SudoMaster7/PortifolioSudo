import type { Project } from "./site";

export const pt = {
  meta: {
    title: "Leonardo Brito — Desenvolvedor Full-Stack e fundador da SUDO",
    description:
      "Portfólio técnico de Leonardo Brito, fundador da SUDO: atendentes de IA no WhatsApp, sistemas de gestão, landing pages e tráfego pago. React, Next.js, Python e n8n, no Rio de Janeiro.",
  },
  nav: {
    about: "Sobre",
    stack: "Stack",
    projects: "Projetos",
    experience: "Experiência",
    education: "Formação",
    contact: "Contato",
    resume: "Currículo",
    theme: "Alternar tema claro/escuro",
  },
  hero: {
    prompt: "leo@sudo:~$ whoami",
    name: "Leonardo Brito",
    subtitle:
      "Desenvolvedor full-stack que transforma processos em sistemas e atendimento em automação com IA.",
    stackLine: "React · Next.js · TypeScript · Python · n8n · Agentes de IA",
    ctaProjects: "Ver projetos",
    ctaSudo: "Conhecer a SUDO",
    ctaResume: "Baixar currículo",
  },
  clients: { title: "Clientes e parceiros" },
  about: {
    title: "Sobre",
    paragraphs: [
      "Sou desenvolvedor full-stack e fundador da SUDO (deusudo.com). Na SUDO, entrego para pequenos e médios negócios atendente de IA no WhatsApp, sistemas de gestão, landing pages, tráfego pago e os dados do negócio num lugar só: menos tarefa repetitiva, mais lucro e controle.",
      "Este portfólio é o lado técnico desse trabalho — o que eu já construí e como. Cuido de ponta a ponta: do levantamento de requisitos com o cliente à modelagem de dados, ao deploy e aos relatórios de resultado.",
      "Venho da infraestrutura: help desk, servidores Linux, pfSense e cabeamento estruturado. Por isso entendo o sistema desde o cabo até a interface. Estou concluindo Ciência da Computação (previsão 2027) e cursando Gestão Comercial, porque tecnologia boa é a que dá resultado para o negócio.",
    ],
    facts: [
      { value: "2023", label: "Em tecnologia desde" },
      { value: "EUA", label: "Cliente internacional" },
      { value: "Produção", label: "Agentes de IA em" },
      { value: "Avançado", label: "Inglês" },
    ],
  },
  stack: { title: "Stack", lead: "Ferramentas que uso em produção, não em tutorial." },
  projects: {
    title: "Projetos",
    lead: "Casos reais. O nome do cliente aparece onde há autorização.",
    viewCase: "Ver o case",
    confidential: "Cliente sob confidencialidade",
    all: "Todos os projetos",
  },
  experience: { title: "Experiência" },
  education: { title: "Formação", certsTitle: "Certificações", verify: "Verificar" },
  contact: {
    title: "Vamos construir algo?",
    lead: "Estou aberto a vagas de desenvolvimento, projetos freelance e parcerias técnicas.",
    cross:
      "Tem um negócio e quer menos tarefa repetitiva e mais lucro e controle? Conheça a SUDO.",
    crossCta: "deusudo.com",
  },
  case: {
    back: "Voltar aos projetos",
    next: "Próximo projeto",
    stack: "Stack",
    status: "Status",
    year: "Ano",
    client: "Contexto",
  },
  footer: {
    rights: "Todos os direitos reservados.",
    built: "Feito com Next.js e hospedado na Vercel.",
    sudo: "SUDO · deusudo.com",
  },
};

export const experiencePt = [
  {
    period: "2025 — hoje",
    role: "Fundador · Desenvolvedor Full-Stack e Automação com IA",
    company: "SUDO — Soluções Digitais",
    bullets: [
      "Empresa própria que entrega para pequenos e médios negócios: atendente de IA no WhatsApp, sistemas de gestão, landing pages, tráfego pago e os dados do negócio num lugar só.",
      "Atuação de ponta a ponta: levantamento de requisitos, modelagem de dados, desenvolvimento, deploy em VPS/Vercel e relatórios de resultado.",
      "Entregas em produção: atendente de IA e painel de pacientes do Espaço Granjear, prontuário eletrônico, sites de clientes e campanhas de Meta Ads da Na Flor da Pele e da Carlito Botecaria.",
    ],
  },
  {
    period: "2025 — 2026",
    role: "Desenvolvedor de Software",
    company: "Fuzzy Lab",
    bullets: [
      "Plataforma de videochamada com recursos de IA: concepção, implementação, entrega e documentação.",
      "Back-end em Python/Django; front-end em HTML, Tailwind CSS e JavaScript com WebRTC.",
      "Docker, modelagem de dados em SQL, Git/GitHub em equipe e rituais ágeis.",
    ],
  },
  {
    period: "2025 — hoje",
    role: "Técnico de Informática — Especialista em Redes",
    company: "FUNDEC",
    bullets: [
      "Projeto e implantação de infraestrutura de rede: cabeamento estruturado, roteadores e switches em salas de aula e áreas administrativas.",
      "Administração de servidores de arquivos e de internet em Linux e pfSense.",
      "Suporte presencial e remoto, gestão de chamados e memorandos técnicos.",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Professor de Informática",
    company: "FUNDEC",
    bullets: [
      "Aulas de hardware, sistemas operacionais (Windows, Linux, macOS), Pacote Office e uso de IA para produtividade.",
      "Oratória e comunicação didática, hoje aplicadas em reuniões e apresentações a clientes.",
    ],
  },
  {
    period: "2023 — 2024",
    role: "Suporte Técnico (Help Desk)",
    company: "Prefeitura de Duque de Caxias",
    bullets: [
      "Suporte de 1º e 2º nível em hardware e software; servidores Linux e pfSense.",
      "Manutenção preventiva e corretiva, crimpagem de cabos e manutenção de impressoras.",
    ],
  },
];

export const educationPt = [
  { course: "Bacharelado em Ciência da Computação", org: "Universidade Veiga de Almeida", period: "Previsão: 2027" },
  { course: "Gestão Comercial", org: "UNIASSELVI", period: "Em andamento" },
  { course: "Técnico em Informática", org: "SESI", period: "Concluído em 2025" },
];

export const projectsPt: Project[] = [
  {
    slug: "deusudo",
    title: "Site da SUDO (deusudo.com)",
    year: "2026",
    status: "No ar",
    client: "Projeto próprio (SUDO)",
    summary:
      "Site comercial e vitrine da SUDO — “Menos tarefa repetitiva. Mais lucro e controle.” — em que o visitante vê o atendente de IA funcionando antes de conversar.",
    stack: ["Next.js", "React", "TypeScript", "CSS", "Groq", "Supabase", "next/og", "Vercel"],
    featured: true,
    links: [{ label: "deusudo.com", href: "https://deusudo.com" }],
    sections: [
      {
        title: "O desafio",
        body: [
          "A SUDO precisava de um site que vendesse para donos de pequenos negócios sem jargão técnico e que, ao mesmo tempo, fosse o monstruário do que a SUDO entrega: em vez de descrever um atendente de IA, mostrar um funcionando.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Demo de atendente no WhatsApp com seletor de ramo (clínica, estética e outros) e um negócio fictício, para o visitante ver a conversa no contexto do próprio negócio.",
          "Configurador do atendente: tom de voz, horário, regras e limites do que ele pode responder.",
          "Vitrine de orçamento que vira pedido no WhatsApp e a calculadora “Faça a conta”, que mostra quanto dinheiro fica na mesa por mês.",
          "Seção de dados unificados, resultados reais de clientes e formulário de diagnóstico que abre o WhatsApp com a mensagem já pronta.",
          "Assistente flutuante “S” e a expressão-marca “Deu Sudo!”.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "Next.js (App Router) com React e TypeScript, CSS próprio baseado em tokens e fontes servidas pelo próprio domínio via next/font.",
          "O assistente “S” responde pela API da Groq com cascata de modelos: se um modelo falha ou atinge o limite, o próximo assume. O interesse do visitante fica registrado no Supabase.",
          "Imagens de compartilhamento geradas com next/og, uma por página de case.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "Para quem não é técnico, demonstração vende mais do que descrição. Mostrar o atendente funcionando responde de uma vez a dúvida “isso serve para o meu negócio?”.",
        ],
      },
    ],
  },
  {
    slug: "agente-ia-whatsapp",
    title: "Agente de atendimento com IA no WhatsApp",
    year: "2025",
    status: "Em produção",
    client: "Espaço Granjear",
    summary:
      "Soraia, a atendente virtual do Espaço Granjear: entende texto e áudio, responde com os dados reais da clínica e reduz o volume de atendimento manual.",
    stack: ["n8n", "Evolution API", "PostgreSQL", "Groq (LLaMA 3.3 70B)", "Whisper", "VPS Linux", "Traefik/SSL"],
    featured: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "O Espaço Granjear é uma clínica multidisciplinar especializada em autismo (TEA), com várias unidades no Rio de Janeiro. O WhatsApp recebia um volume alto de mensagens, e perguntas repetidas (convênios, horários, endereços das unidades, terapias oferecidas) consumiam a recepção. Fora do horário, a resposta simplesmente não acontecia.",
        ],
      },
      {
        title: "A solução",
        body: [
          "A Soraia: um agente conversacional com persona própria, alimentado com os dados reais da clínica — unidades, especialidades, convênios aceitos e regras de agendamento.",
          "O agente entende mensagens de texto e de áudio — o áudio é transcrito com Whisper antes de entrar no fluxo, porque boa parte dos pacientes manda voz em vez de digitar.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "Evolution API faz a ponte com o WhatsApp e entrega os eventos via webhook para o n8n, que orquestra o fluxo.",
          "O histórico de conversa e o contexto ficam em PostgreSQL, o que permite continuidade entre mensagens e auditoria depois.",
          "A inferência roda na Groq (LLaMA 3.3 70B) por custo e latência; Whisper cuida da transcrição de áudio.",
          "Tudo em VPS Linux atrás de Traefik com SSL automático, isolado em containers.",
        ],
      },
      {
        title: "Resultado",
        body: [
          "Atendimento de primeira linha 24/7, com triagem antes de chegar na recepção humana. Dados de pacientes ficam fora do prompt e as telas de demonstração têm informações sensíveis suprimidas.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "Agente bom é agente com escopo fechado: quanto mais explícito o limite do que ele pode afirmar, menos alucinação e menos retrabalho humano.",
          "Transcrição de áudio não é detalhe — é o que faz o público real usar a ferramenta.",
        ],
      },
    ],
  },
  {
    slug: "painel-granjear",
    title: "Painel Granjear — gestão de pacientes",
    year: "2026",
    status: "Em produção",
    client: "Espaço Granjear",
    summary:
      "Sistema de cadastro, visualização e atualização de pacientes que é a base da gestão do Espaço Granjear, com manutenção contínua e roadmap de agenda, nota fiscal e financeiro.",
    stack: ["[preencher — conferir package.json do granjear-cadastro]"],
    featured: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "Com várias unidades e equipe multidisciplinar, o Espaço Granjear — clínica especializada em autismo (TEA) — precisava de uma base única e confiável de pacientes, de onde o resto da gestão pudesse partir.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Sistema de cadastro, visualização e atualização de pacientes, usado como base da gestão da clínica.",
          "Manutenção contínua feita por mim, com ajustes conforme a rotina da equipe.",
        ],
      },
      {
        title: "Próximos passos",
        body: ["Agenda, emissão de nota fiscal, módulo financeiro e expansão para novas unidades."],
      },
      {
        title: "O que aprendi",
        body: [
          "Quando o sistema vira a base da operação, o cadastro é o alicerce: um bom modelo de paciente agora é o que permite agenda e financeiro depois, sem retrabalho.",
        ],
      },
    ],
  },
  {
    slug: "lg-solucoes",
    title: "Marca, site e CRM para a LG Soluções",
    year: "2026",
    status: "Em andamento",
    client: "LG Soluções",
    summary:
      "Presença digital completa: briefing, identidade visual, site, Instagram com a primeira leva de posts, tráfego pago e um CRM de leads por estágio.",
    stack: ["Identidade visual", "Site", "Instagram", "Tráfego pago", "CRM", "[preencher — stack do site e do CRM]"],
    featured: true,
    links: [
      { label: "Site", href: "https://lg-solucoes.vercel.app" },
      { label: "Instagram @lgfinancas", href: "https://www.instagram.com/lgfinancas/" },
    ],
    sections: [
      {
        title: "A solução",
        body: [
          "Projeto completo de presença digital, começando pelo briefing com o cliente e seguindo para a identidade visual.",
          "Site institucional e Instagram @lgfinancas com a primeira leva de posts.",
          "Tráfego pago levando os contatos para um sistema de gestão de leads por estágio (CRM), para nenhum contato se perder no caminho.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "Marca, site, anúncio e CRM funcionam como um funil só. Fazer tudo junto evita que o lead gerado pelo anúncio esfrie sem acompanhamento.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-performance",
    title: "Campanhas de Meta Ads com relatório de performance",
    year: "2026",
    status: "Entregue",
    client: "Na Flor da Pele Spa & Estética (Tijuca, RJ) e Carlito Botecaria (São Paulo)",
    summary:
      "Campanhas de mensagem (Click-to-WhatsApp) em parceria com a Chama Marketing: de zero investimento a 546 conversas em 120 dias para a Na Flor da Pele.",
    stack: ["Meta Ads", "Click-to-WhatsApp", "Landing pages", "Relatórios"],
    featured: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "A Na Flor da Pele Spa & Estética não anunciava: R$ 0 investidos nos 90 dias anteriores e nenhum contato vindo do Facebook. A Carlito Botecaria impulsionava publicações sem segmentação, sem saber o retorno.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Em parceria com a Chama Marketing: diagnóstico de linha de base antes de investir, campanhas de mensagem que levam direto para o WhatsApp no lugar do impulsionamento e relatório periódico com custo por conversa.",
        ],
      },
      {
        title: "Resultado",
        body: [
          "Na Flor da Pele — linha de base (jul/2026): R$ 0 investidos nos 90 dias anteriores e Facebook com 0 contatos.",
          "Fase 1 (primeiros 30 dias): 138 conversas no WhatsApp, a R$ 3,35 por conversa. O melhor anúncio chegou a R$ 2,58 por conversa.",
          "Acumulado em 120 dias (21/07 a 17/11/2026): 546 conversas, com custo médio de R$ 5,01 por conversa.",
          "Carlito Botecaria: 167 conversas em 36 dias após a troca de impulsionamento por campanha de mensagem segmentada.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "Sem linha de base, qualquer número parece bom. Medir antes é o que transforma anúncio em argumento.",
          "Fadiga de criativo e saturação de público aparecem primeiro no custo por conversa. Por isso trabalho em ciclos de 3 a 4 semanas com criativos novos.",
        ],
      },
    ],
  },
  {
    slug: "prontuario-eletronico",
    title: "Prontuário eletrônico clínico",
    year: "2025",
    status: "Em produção",
    client: "Espaço Granjear",
    summary:
      "Sistema mobile-first com controle de acesso por perfil, evolução clínica em formato SOAP, ditado por voz e adequação à LGPD.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "RBAC"],
    featured: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "O Espaço Granjear é uma clínica multidisciplinar especializada em autismo (TEA), com várias unidades no Rio de Janeiro. O registro clínico acontecia no papel e em planilhas. Sem histórico consultável, cada atendimento começava do zero e informação circulava por canais inseguros.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Prontuário mobile-first, pensado para ser usado com uma mão durante a consulta.",
          "Evolução clínica no formato SOAP (subjetivo, objetivo, avaliação, plano) e ditado por voz para o profissional não perder tempo digitando.",
          "Controle de acesso por perfil (RBAC): recepção, profissional e administração veem conjuntos diferentes de dados.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "Supabase como banco e camada de autenticação, com políticas de acesso no próprio banco (row level security) em vez de apenas no front-end.",
          "Design system extraído da paleta do logo da clínica, então o sistema parece parte da marca e não uma ferramenta genérica.",
          "Decisões de LGPD registradas: minimização de dados, trilha de acesso e separação entre dado clínico e dado administrativo.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "Em software de saúde, a regra de acesso pertence ao banco. Validação só no front-end é conveniência, não segurança.",
        ],
      },
    ],
  },
  {
    slug: "logistica-frota",
    title: "Sistema de logística e gestão de frota",
    year: "2025",
    status: "Em desenvolvimento (MVP)",
    client: "Distribuidora de embalagens com frota própria",
    summary:
      "Rastreamento de entregas, importação de NF, avisos automáticos por WhatsApp, comprovante de entrega e módulo de frota com mapa ao vivo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "MapLibre", "Vercel"],
    featured: true,
    confidential: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "A distribuidora não sabia onde estava cada entrega e o cliente final ligava para perguntar. A frota era controlada em papel: combustível, manutenção e jornada do motorista sem registro consultável.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Rastreamento de entregas com status por etapa e comprovante de entrega registrado no celular do motorista.",
          "Importação de nota fiscal para criar as entregas sem digitação manual.",
          "Avisos automáticos por WhatsApp para o cliente final quando a entrega sai e quando chega.",
          "Módulo de frota: mapa ao vivo, controle de combustível, manutenção e jornada do motorista.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "Levantamento técnico e modelagem de dados conduzidos antes da primeira linha de código — entregas, rotas, veículos, motoristas e eventos como entidades separadas.",
          "Supabase (PostgreSQL) para dados e autenticação; MapLibre para o mapa, sem dependência de licença proprietária.",
          "Front-end Next.js com shadcn/ui, deploy na Vercel.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "O valor aqui estava na modelagem, não na tela. Acertar o modelo de domínio primeiro foi o que permitiu adicionar o módulo de frota sem reescrever o sistema.",
        ],
      },
    ],
  },
  {
    slug: "jogo-historia-computacao",
    title: "Jogo educativo de História da Computação",
    year: "2026",
    status: "Em desenvolvimento (TCC)",
    client: "TCC em grupo — Ciência da Computação, UVA",
    summary:
      "Jogo web 3D, mobile-first, que ensina história da computação a adolescentes por meio dos problemas que cada era precisou resolver.",
    stack: ["TypeScript", "React", "Three.js", "React Three Fiber", "Zustand", "Vite", "PWA", "Vitest", "Playwright"],
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7/history-computer" }],
    sections: [
      {
        title: "O desafio",
        body: [
          "Ensinar história da computação para adolescentes sem virar aula expositiva. O título acadêmico resume a proposta: “Um Jogo Educativo Endógeno para o Ensino de História da Computação por meio de seus Problemas Históricos” — o conteúdo está dentro da mecânica, não pendurado nela.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Seis eras da computação, cada uma com fases de plataforma e portões de conceito.",
          "Minijogo de terminal no fim de cada fase e chefe final “BUG Day 0”.",
          "Pontuação por eficiência e ranking assíncrono.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "React com React Three Fiber sobre Three.js para a cena 3D, estado em Zustand e build com Vite, instalável como PWA.",
          "Testes unitários com Vitest e de ponta a ponta com Playwright.",
        ],
      },
    ],
  },
  {
    slug: "landing-espaco-granjear",
    title: "Site do Espaço Granjear",
    year: "2026",
    status: "No ar",
    client: "Espaço Granjear",
    summary:
      "Landing page institucional da clínica, com as cinco unidades, e material de apresentação comercial para parceiros: operadoras, escolas e empresas.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    featured: false,
    links: [{ label: "espacogranjear.com.br", href: "https://espacogranjear.com.br" }],
    sections: [
      {
        title: "A solução",
        body: [
          "Landing page institucional do Espaço Granjear, clínica multidisciplinar especializada em autismo (TEA), apresentando as unidades de Xerém, Centro de Duque de Caxias, São Cristóvão, Botafogo e Copacabana.",
          "Material de apresentação comercial para parceiros: operadoras de saúde, escolas e empresas.",
        ],
      },
      {
        title: "Arquitetura",
        body: ["Site estático, leve no celular, hospedado na Vercel."],
      },
    ],
  },
  {
    slug: "plataforma-videochamada-ia",
    title: "Plataforma de videochamada com IA",
    year: "2025 — 2026",
    status: "Entregue",
    client: "Fuzzy Lab",
    summary:
      "Plataforma de videochamada com recursos de IA, desenvolvida e mantida em equipe do conceito à documentação técnica.",
    stack: ["Python", "Django", "WebRTC", "Tailwind CSS", "JavaScript", "Docker", "SQL"],
    featured: false,
    sections: [
      {
        title: "A solução",
        body: [
          "Plataforma de videochamada em WebRTC com recursos de IA integrados, com participação em todo o ciclo: concepção, implementação, entrega e documentação.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "Back-end em Python/Django, front-end em HTML, Tailwind CSS e JavaScript com WebRTC para a mídia em tempo real.",
          "Containers Docker, modelagem de dados em SQL e versionamento com Git/GitHub em equipe.",
          "Documentação técnica com diagramas de classe e modelo de domínio, usada pela própria equipe como referência.",
        ],
      },
      {
        title: "O que aprendi",
        body: [
          "WebRTC expõe rápido qualquer fraqueza de infraestrutura. Trabalhar em equipe com documentação viva foi o que manteve o projeto navegável.",
        ],
      },
    ],
  },
  {
    slug: "soumente",
    title: "Soumente",
    year: "2025",
    status: "Projeto próprio",
    client: null,
    summary:
      "App mobile de desenvolvimento pessoal com gamificação em três estágios: sementes, raízes e frutos.",
    stack: ["React Native", "Expo", "Supabase", "Zustand", "API Anthropic"],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7" }],
    sections: [
      {
        title: "A solução",
        body: [
          "Aplicativo de desenvolvimento pessoal onde o progresso do usuário é representado por uma metáfora de crescimento: sementes viram raízes, raízes viram frutos.",
          "Fluxo de autenticação e criação de conteúdo funcionais, com geração de conteúdo apoiada pela API da Anthropic.",
        ],
      },
      {
        title: "Arquitetura",
        body: [
          "React Native com Expo para rodar nas duas plataformas a partir de uma base.",
          "Supabase para autenticação e dados; Zustand para estado local, mantendo o app leve e previsível.",
        ],
      },
    ],
  },
  {
    slug: "video-ia-eua",
    title: "Série de vídeos com IA para marca nos EUA",
    year: "2025",
    status: "Entregue",
    client: "CURAIV — terapia IV em Chicago (via Upwork)",
    summary:
      "Reels cinematográficos, identidade visual e cortes por plataforma, com pipeline de produção 100% baseado em IA.",
    stack: ["Runway Gen-4", "ElevenLabs", "Suno", "CapCut"],
    featured: false,
    sections: [
      {
        title: "A solução",
        body: [
          "Série de Reels cinematográficos para uma marca de terapia intravenosa em Chicago, com identidade visual consistente e cortes ajustados por plataforma.",
        ],
      },
      {
        title: "Pipeline",
        body: [
          "Runway Gen-4 para a geração de cena, ElevenLabs para locução, Suno para trilha e CapCut para montagem e cortes.",
        ],
      },
      {
        title: "Resultado",
        body: [
          "Projeto conduzido integralmente em inglês, do briefing à entrega, com cliente internacional.",
        ],
      },
    ],
  },
  {
    slug: "site-chama-marketing",
    title: "Site da Chama Marketing",
    year: "2026",
    status: "[preencher]",
    client: "Chama Marketing (agência parceira)",
    summary:
      "Site institucional da agência, preparado para receber campanhas de captação no Meta Ads e no Google Ads.",
    stack: ["HTML", "CSS", "JavaScript"],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7/Chama-MKT" }],
    sections: [
      {
        title: "A solução",
        body: [
          "Site institucional da Chama Marketing, agência parceira da SUDO, estruturado para servir de destino a campanhas de captação no Meta Ads e no Google Ads.",
        ],
      },
    ],
  },
  {
    slug: "landing-deborah-bolos",
    title: "Landing page Deborah Bolos e Doces",
    year: "2026",
    status: "[preencher]",
    client: "Deborah Bolos e Doces",
    summary:
      "Landing page de venda para confeitaria caseira (loja e delivery), focada em conversão para o WhatsApp e SEO local.",
    stack: ["[preencher]"],
    featured: false,
    links: [{ label: "Site", href: "[preencher]" }],
    sections: [
      {
        title: "A solução",
        body: [
          "Landing page de venda para uma confeitaria caseira com loja e delivery, em que o caminho do visitante termina numa conversa no WhatsApp.",
          "SEO local para aparecer para quem procura bolos e doces na região.",
        ],
      },
    ],
  },
  {
    slug: "gestao-frota-pwa",
    title: "App de gestão de frota offline",
    year: "2026",
    status: "[preencher]",
    client: "Órgão público (uso interno)",
    summary:
      "PWA para agendar e controlar 5 veículos e 5 motoristas, pensado para qualquer servidor usar, que funciona sem internet e sincroniza quando a conexão volta.",
    stack: ["PWA", "Offline-first", "[preencher]"],
    featured: false,
    confidential: true,
    sections: [
      {
        title: "O desafio",
        body: [
          "Controlar 5 veículos e 5 motoristas — carros fixos e carros livres para entregas e transporte — de um jeito que qualquer servidor consiga usar, com ou sem conexão.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Aplicativo web instalável (PWA) para agendar e controlar o uso dos veículos e dos motoristas.",
          "Funciona sem internet: os registros ficam no aparelho e sincronizam quando a conexão volta.",
        ],
      },
    ],
  },
  {
    slug: "app-seguranca-mulheres",
    title: "Aplicativo de segurança para mulheres",
    year: "2026",
    status: "Em desenvolvimento (TCC)",
    client: null,
    summary:
      "Botão de emergência que envia a geolocalização para uma central de verificação e registra áudio e imagem no momento do acionamento.",
    stack: ["React Native", "Expo", "Supabase", "Geolocalização"],
    featured: false,
    sections: [
      {
        title: "O desafio",
        body: [
          "Em situação de risco, a vítima não tem tempo de explicar onde está nem de provar o que aconteceu.",
        ],
      },
      {
        title: "A solução",
        body: [
          "Um acionamento único dispara a geolocalização para uma central de verificação e inicia o registro de áudio e imagem, criando evidência no momento do fato.",
        ],
      },
    ],
  },
];
