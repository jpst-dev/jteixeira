// Textos curtos da interface. O PT define a forma; o EN é tipado contra ela,
// então uma chave faltando em qualquer idioma quebra a checagem de tipos.
import type { Lang } from './rotas';

const pt = {
  meta: {
    titulo: 'João Pedro Teixeira — Full Stack Developer · AI-Native Engineering',
    descricao:
      'Desenvolvedor full stack · AI-Native Engineering. 4+ anos construindo produtos web do Design System à API: Vue/Nuxt, React, TypeScript e C#/.NET, com Claude Code, agentes de IA e MCP no centro do fluxo e foco em testes e qualidade.',
    locale: 'pt_BR',
    htmlLang: 'pt-BR',
  },
  nav: {
    aria: 'Navegação principal',
    links: { sobre: 'Sobre', carreira: 'Carreira', projetos: 'Projetos', skills: 'Skills', contato: 'Contato' },
    baixarCv: 'Baixar CV',
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
    menuMobile: 'Menu mobile',
    // Seletor de idioma: aponta para o outro idioma.
    trocarIdioma: 'EN',
    trocarIdiomaAria: 'EN — View in English',
  },
  hero: {
    local: 'Lins, SP · remoto',
    frases: ['Full Stack Developer', 'AI-Native Engineering', 'Vue/Nuxt · React · TypeScript', 'C#/.NET · APIs REST', 'Claude Code · AI Agents · MCP'],
    frasesSr:
      'Full Stack Developer · AI-Native Engineering — Vue/Nuxt, React, TypeScript, C#/.NET, Claude Code, AI Agents e MCP',
    pitch: 'Construo produtos web do Design System à API — com IA no centro do fluxo e eu no controle da qualidade.',
    verProjetos: 'Ver projetos',
    baixarCv: 'Baixar CV',
    fotoAlt: 'Foto de João Pedro Teixeira',
    disponivel: 'disponível',
    rolarAria: 'Rolar para a seção Sobre',
  },
  sobre: {
    titulo: 'Sobre',
    linha1: 'Um pouco',
    linha2: 'sobre mim.',
    paragrafos: [
      'Sou desenvolvedor full stack com mais de 4 anos construindo produtos web — e com IA no centro de como eu desenvolvo.',
      'Passei por três frentes no Mercado Eletrônico, uma plataforma de compras B2B: o dashboard e as telas principais do produto (time Home), o Design System da plataforma (EDS, incluindo a nova versão em Vue 3) e, hoje, desenvolvimento full stack no time de Contas a Pagar e Automação de Notas, onde adaptei as jornadas fiscais à Reforma Tributária. Uso Vue/Nuxt no front e C#/.NET no back.',
    ],
    iaTitulo: 'Uso IA no desenvolvimento desde antes de ela virar padrão no mercado',
    ia: [
      'Fluxo agêntico estruturado: especificação → plano → implementação com agentes → testes → revisão humana.',
      'Customizo as ferramentas: skills de code review, MCPs (Jira, Playwright), agentes que acompanham merge requests e instruções de projeto que mantêm o padrão do código.',
      'IA acelera, mas a arquitetura, a revisão e a qualidade são minhas: TDD e testes em tudo que é gerado.',
    ],
    entregasTitulo: 'O que entrego',
    entregas: [
      'Interfaces escaláveis e Design Systems componentizados',
      'APIs REST em .NET integradas ao front',
      'Cobertura de testes e CI desde o início',
      'Ganho real de velocidade com IA, sem abrir mão de boas práticas',
    ],
    stats: [
      { valor: '4+ anos', legenda: 'construindo produtos web' },
      { valor: '35+ aplicações', legenda: 'rodam no design system que evoluí' },
      { valor: '12 jornadas', legenda: 'adaptadas à Reforma Tributária 2027' },
    ],
  },
  marquee: { aria: 'Tecnologias com que trabalho' },
  carreira: {
    titulo: 'Carreira',
    linha1: 'Onde venho',
    linha2: 'construindo.',
    formacao: 'Formação',
    certificacoes: 'Certificações',
  },
  projetos: {
    titulo: 'Projetos',
    linha1: 'Coisas que',
    linha2: 'eu construí.',
    outros: 'Outros projetos',
    verCase: 'Ver case',
    voltar: 'voltar para projetos',
    verSite: 'Ver site',
    repositorio: 'Repositório',
    problema: 'Problema',
    solucao: 'Solução',
    proximo: 'Próximo projeto',
    screenshotAlt: 'Screenshot do projeto',
    ampliar: 'Ampliar imagem',
    fechar: 'Fechar',
    imagemAnterior: 'Imagem anterior',
    proximaImagem: 'Próxima imagem',
  },
  skills: { titulo: 'Skills', linha1: 'Com o que', linha2: 'eu trabalho.', diaADia: 'No dia a dia', jaUsei: 'Também já usei' },
  contato: {
    titulo: 'Contato',
    linha1: 'Vamos',
    linha2: 'conversar?',
    texto:
      'Aberto a oportunidades como Full Stack / AI-Native Developer — e a trocar ideia sobre Vue, .NET, Design Systems e IA no desenvolvimento.',
    copiar: 'Copiar',
    copiado: 'Copiado!',
    copiadoStatus: 'E-mail copiado para a área de transferência',
  },
  form: {
    nome: 'Seu nome',
    email: 'Seu e-mail',
    mensagem: 'Sua mensagem',
    enviar: 'Enviar mensagem',
    enviando: 'Enviando...',
    enviado: 'Mensagem enviada! Obrigado pelo contato.',
    erro: 'Algo deu errado — tente novamente ou use o e-mail direto abaixo.',
  },
  rodape: { feitoCom: 'Feito com Astro, Vue & Tailwind' },
  cv: {
    tituloPagina: 'João Pedro Teixeira — Currículo',
    resumoTitulo: 'Resumo',
    resumo:
      'Desenvolvedor full stack com 4+ anos construindo produtos web, com IA no centro de como eu desenvolvo. No Mercado Eletrônico (compras B2B), passei pelo dashboard do produto, pelo Design System da plataforma (incluindo o EletroDS Next em Vue 3) e hoje atuo full stack em Contas a Pagar, com Vue/Nuxt e C#/.NET. Fluxo agêntico estruturado (especificação → plano → agentes → testes → revisão humana) com Claude Code, MCPs e agentes customizados: a IA acelera, mas arquitetura, revisão e qualidade (TDD) são minhas.',
    experiencia: 'Experiência',
    projetos: 'Projetos',
    habilidades: 'Habilidades',
    formacao: 'Formação',
    idiomas: 'Idiomas',
    certificacoes: 'Certificações',
  },
};

export type Dicionario = typeof pt;

const en: Dicionario = {
  meta: {
    titulo: 'João Pedro Teixeira — Full Stack Developer · AI-Native Engineering',
    descricao:
      'Full stack developer · AI-Native Engineering. 4+ years building web products from Design System to API: Vue/Nuxt, React, TypeScript and C#/.NET, with Claude Code, AI agents and MCP at the core of the workflow and a focus on testing and quality.',
    locale: 'en_US',
    htmlLang: 'en',
  },
  nav: {
    aria: 'Main navigation',
    links: { sobre: 'About', carreira: 'Career', projetos: 'Projects', skills: 'Skills', contato: 'Contact' },
    baixarCv: 'Download CV',
    abrirMenu: 'Open menu',
    fecharMenu: 'Close menu',
    menuMobile: 'Mobile menu',
    trocarIdioma: 'PT',
    trocarIdiomaAria: 'PT — Ver em português',
  },
  hero: {
    local: 'Lins, Brazil · remote',
    frases: ['Full Stack Developer', 'AI-Native Engineering', 'Vue/Nuxt · React · TypeScript', 'C#/.NET · REST APIs', 'Claude Code · AI Agents · MCP'],
    frasesSr:
      'Full Stack Developer · AI-Native Engineering — Vue/Nuxt, React, TypeScript, C#/.NET, Claude Code, AI Agents and MCP',
    pitch: 'I build web products from Design System to API — with AI at the core of my workflow and me in charge of quality.',
    verProjetos: 'See projects',
    baixarCv: 'Download resume',
    fotoAlt: 'Photo of João Pedro Teixeira',
    disponivel: 'available',
    rolarAria: 'Scroll to the About section',
  },
  sobre: {
    titulo: 'About',
    linha1: 'A little',
    linha2: 'about me.',
    paragrafos: [
      "I'm a full stack developer with 4+ years building web products — with AI at the core of how I build.",
      "At Mercado Eletrônico, a B2B procurement platform, I've worked on three fronts: the product's dashboard and main screens (Home team), the platform's Design System (EDS, including the new Vue 3 version) and, today, full stack development on the Accounts Payable and Invoice Automation team, where I adapted the tax journeys to Brazil's Tax Reform. I use Vue/Nuxt on the front end and C#/.NET on the back end.",
    ],
    iaTitulo: 'I was using AI in development before it became the industry standard',
    ia: [
      'A structured agentic workflow: spec → plan → implementation with agents → tests → human review.',
      'I customize the tooling: code review skills, MCPs (Jira, Playwright), agents that follow merge requests and project instructions that keep the code consistent.',
      'AI speeds things up, but architecture, review and quality are on me: TDD and tests for everything that gets generated.',
    ],
    entregasTitulo: 'What I deliver',
    entregas: [
      'Scalable interfaces and component-based Design Systems',
      '.NET REST APIs integrated with the front end',
      'Test coverage and CI from day one',
      'Real speed gains with AI, without cutting corners',
    ],
    stats: [
      { valor: '4+ years', legenda: 'building web products' },
      { valor: '35+ apps', legenda: 'run on the design system I evolved' },
      { valor: '12 journeys', legenda: 'adapted to Brazil’s 2027 Tax Reform' },
    ],
  },
  marquee: { aria: 'Technologies I work with' },
  carreira: {
    titulo: 'Career',
    linha1: "Where I've been",
    linha2: 'building.',
    formacao: 'Education',
    certificacoes: 'Certifications',
  },
  projetos: {
    titulo: 'Projects',
    linha1: 'Things',
    linha2: "I've built.",
    outros: 'Other projects',
    verCase: 'View case study',
    voltar: 'back to projects',
    verSite: 'Visit site',
    repositorio: 'Repository',
    problema: 'Problem',
    solucao: 'Solution',
    proximo: 'Next project',
    screenshotAlt: 'Screenshot of',
    ampliar: 'Enlarge image',
    fechar: 'Close',
    imagemAnterior: 'Previous image',
    proximaImagem: 'Next image',
  },
  skills: { titulo: 'Skills', linha1: 'What I', linha2: 'work with.', diaADia: 'Day to day', jaUsei: 'Also used' },
  contato: {
    titulo: 'Contact',
    linha1: "Let's",
    linha2: 'talk?',
    texto:
      "Open to opportunities as a Full Stack / AI-Native Developer — and always happy to talk Vue, .NET, Design Systems and AI in software development.",
    copiar: 'Copy',
    copiado: 'Copied!',
    copiadoStatus: 'Email copied to clipboard',
  },
  form: {
    nome: 'Your name',
    email: 'Your email',
    mensagem: 'Your message',
    enviar: 'Send message',
    enviando: 'Sending...',
    enviado: 'Message sent! Thanks for reaching out.',
    erro: 'Something went wrong — please try again or use the email below.',
  },
  rodape: { feitoCom: 'Built with Astro, Vue & Tailwind' },
  cv: {
    tituloPagina: 'João Pedro Teixeira — Resume',
    resumoTitulo: 'Summary',
    resumo:
      'Full stack developer with 4+ years building web products, with AI at the core of how I build. At Mercado Eletrônico (B2B procurement), I worked on the product dashboard and the platform Design System (including EletroDS Next in Vue 3), and now work full stack on Accounts Payable with Vue/Nuxt and C#/.NET. Structured agentic workflow (spec → plan → agents → tests → human review) with Claude Code, MCPs and custom agents: AI speeds things up, but architecture, review and quality (TDD) are on me.',
    experiencia: 'Experience',
    projetos: 'Projects',
    habilidades: 'Skills',
    formacao: 'Education',
    idiomas: 'Languages',
    certificacoes: 'Certifications',
  },
};

export const ui: Record<Lang, Dicionario> = { pt, en };

export const t = (lang: Lang): Dicionario => ui[lang];
