// Índice da imagem ao lado na galeria ampliada; dá a volta nas pontas.
export const vizinho = (atual: number, total: number, passo: 1 | -1): number => (atual + passo + total) % total;

// Texto alternativo de cada print: a legenda do projeto, quando há, ou o genérico "Screenshot do projeto X".
export const altImagem = (legendas: string[] | undefined, i: number, generico: string): string => legendas?.[i] || generico;
