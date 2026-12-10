import { describe, it, expect } from 'vitest';
import { altImagem, vizinho } from './galeria';

describe('vizinho', () => {
  it('moves to the next or previous image', () => {
    expect(vizinho(1, 4, 1)).toBe(2);
    expect(vizinho(1, 4, -1)).toBe(0);
  });

  it('wraps around at both ends', () => {
    expect(vizinho(3, 4, 1)).toBe(0);
    expect(vizinho(0, 4, -1)).toBe(3);
  });
});

describe('altImagem', () => {
  it('uses the caption of the image when there is one', () => {
    expect(altImagem(['Quadro', 'Terminal'], 1, 'Screenshot do projeto X')).toBe('Terminal');
  });

  it('falls back to the generic text without a caption', () => {
    expect(altImagem(undefined, 0, 'Screenshot do projeto X')).toBe('Screenshot do projeto X');
    expect(altImagem(['Quadro'], 3, 'Screenshot do projeto X')).toBe('Screenshot do projeto X');
  });
});
