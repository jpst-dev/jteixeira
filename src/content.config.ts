import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    problema: z.string(),
    solucao: z.string(),
    stack: z.array(z.string()),
    papel: z.string(),
    linkRepo: z.string().url().optional(),
    linkDemo: z.string().url().optional(),
    // Posição na seção Projetos da home (os 3 primeiros vão para a vitrine), no "próximo projeto" e no currículo (menor primeiro).
    ordem: z.number().int(),
    // Rótulo curto mostrado na vitrine ("Produto no ar", "Ferramenta desktop"...).
    tipo: z.string(),
    imagens: z.array(z.string()).default([]),
    // Texto alternativo de cada imagem, na mesma ordem de `imagens` (sem ele, vale o genérico).
    legendas: z.array(z.string()).optional(),
  }),
});

// Só os campos traduzíveis; o resto vem do projeto PT de mesmo id (ver lib/mesclarProjeto).
const projetosEn = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projetos-en' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    problema: z.string(),
    solucao: z.string(),
    tipo: z.string(),
    papel: z.string(),
    legendas: z.array(z.string()).optional(),
  }),
});

const anoMes = z.string().regex(/^\d{4}-\d{2}$/);

const carreira = defineCollection({
  loader: file('src/content/carreira.json'),
  schema: z.object({
    empresa: z.string(),
    logo: z.string().optional(),
    cargo: z.string(),
    local: z.string(),
    inicio: anoMes,
    fim: anoMes.optional(),
    // Uma frase sobre o time/produto, antes dos bullets.
    descricao: z.string().optional(),
    bullets: z.array(z.string()),
    tags: z.array(z.string()),
    en: z.object({ cargo: z.string(), local: z.string(), descricao: z.string().optional(), bullets: z.array(z.string()), tags: z.array(z.string()).optional() }).optional(),
  }),
});

export const collections = { projetos, projetosEn, carreira };
