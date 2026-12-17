// Dados compartilhados entre o site e o currículo (/cv), por idioma.
import type { Lang } from '../i18n/rotas';

export const contato = {
  email: 'jteixeira.dev@outlook.com',
  site: 'jteixeira.dev',
  linkedin: 'linkedin.com/in/jpst-dev',
  github: 'github.com/jpst-dev',
  local: { pt: 'Lins, SP · remoto', en: 'Lins, Brazil · remote' } satisfies Record<Lang, string>,
};

// diaADia: o que uso no trabalho hoje; jaUsei: tecnologias com que já entreguei projetos
// (ver src/content/projetos). Um grupo pode ter só jaUsei.
type Grupo = { categoria: string; diaADia: string[]; jaUsei: string[] };

export const skills: Record<Lang, Grupo[]> = {
  pt: [
    {
      categoria: 'Front-end',
      diaADia: ['Vue.js', 'Nuxt', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Design System', 'Design tokens', 'Figma'],
      jaUsei: ['React', 'Next.js', 'Pinia'],
    },
    {
      categoria: 'Backend',
      diaADia: ['C#', '.NET', 'APIs REST', 'Integração front ↔ API', 'Observabilidade'],
      jaUsei: ['Node.js'],
    },
    {
      categoria: 'AI-Native Engineering',
      diaADia: ['Claude Code', 'Cursor', 'Agentes de código', 'MCP (Jira, Playwright)', 'Skills e agentes customizados', 'Agentes em merge requests', 'Refatoração e testes com IA', 'Revisão humana'],
      jaUsei: [],
    },
    {
      categoria: 'Qualidade, testes & entrega',
      diaADia: ['TDD', 'Jest', 'Cypress', 'Playwright', 'Code review', 'CI/CD', 'Docker', 'Acessibilidade', 'Performance web'],
      jaUsei: ['Vitest'],
    },
    {
      categoria: 'Desktop & sistemas',
      diaADia: [],
      jaUsei: ['Rust', 'Tauri 2', 'axum', 'SQLite', 'WebRTC (LiveKit)', 'WPF', 'PowerShell'],
    },
  ],
  en: [
    {
      categoria: 'Front end',
      diaADia: ['Vue.js', 'Nuxt', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Design System', 'Design tokens', 'Figma'],
      jaUsei: ['React', 'Next.js', 'Pinia'],
    },
    {
      categoria: 'Back end',
      diaADia: ['C#', '.NET', 'REST APIs', 'Front end ↔ API integration', 'Observability'],
      jaUsei: ['Node.js'],
    },
    {
      categoria: 'AI-Native Engineering',
      diaADia: ['Claude Code', 'Cursor', 'Coding agents', 'MCP (Jira, Playwright)', 'Custom skills and agents', 'Merge request agents', 'AI-driven refactoring and testing', 'Human review'],
      jaUsei: [],
    },
    {
      categoria: 'Quality, testing & delivery',
      diaADia: ['TDD', 'Jest', 'Cypress', 'Playwright', 'Code review', 'CI/CD', 'Docker', 'Accessibility', 'Web performance'],
      jaUsei: ['Vitest'],
    },
    {
      categoria: 'Desktop & systems',
      diaADia: [],
      jaUsei: ['Rust', 'Tauri 2', 'axum', 'SQLite', 'WebRTC (LiveKit)', 'WPF', 'PowerShell'],
    },
  ],
};

type Formacao = { curso: string; instituicao: string; periodo: string };

export const formacao: Record<Lang, Formacao[]> = {
  pt: [
    { curso: 'CST em Gestão da Tecnologia da Informação', instituicao: 'UNIGRANDE', periodo: '2025 — 2027 · cursando' },
    { curso: 'Tecnólogo em Tecnologia da Informação', instituicao: 'FATEC-SP', periodo: '2020 — 2022 · 2 anos concluídos' },
  ],
  en: [
    { curso: 'Associate Degree in IT Management', instituicao: 'UNIGRANDE', periodo: '2025 — 2027 · in progress' },
    { curso: 'Associate Degree in Information Technology', instituicao: 'FATEC-SP', periodo: '2020 — 2022 · 2 years completed' },
  ],
};

export const certificacoes: Record<Lang, string[]> = {
  pt: [
    'Formação Engenheiro de IA Generativa 2026: IA na Prática',
    'Engenharia de Prompt: ChatGPT, Gemini, Meta AI, Grok e mais',
    'TDC 2024 São Paulo — Trilhas Web & Front-end, JavaScript & Node.js e UX Design',
    'TDC 2023 Business — Trilha JavaScript e TypeScript',
    'TDC 2022 Business — Trilha Web / Front-end',
    'Performance Web I e II: otimização, Critical Path, HTTP/2 e Resource Hints',
    'Cypress: automação de testes E2E',
    'Desenvolvimento Web Completo 2022',
  ],
  en: [
    'Generative AI Engineer Program 2026: AI in Practice',
    'Prompt Engineering: ChatGPT, Gemini, Meta AI, Grok and more',
    'TDC 2024 São Paulo — Web & Front-end, JavaScript & Node.js and UX Design tracks',
    'TDC 2023 Business — JavaScript and TypeScript track',
    'TDC 2022 Business — Web / Front-end track',
    'Web Performance I and II: optimization, Critical Path, HTTP/2 and Resource Hints',
    'Cypress: E2E test automation',
    'Complete Web Development 2022',
  ],
};

export const idiomas: Record<Lang, string[]> = {
  pt: ['Português — nativo', 'Inglês — avançado (C1)'],
  en: ['Portuguese — native', 'English — advanced (C1)'],
};
