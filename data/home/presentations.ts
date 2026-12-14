import { publications } from '@/data/publications';

function presentation(citationKey: string, conference: string, format: string) {
  // A preprint and a conference paper can share a citation key in this bibliography.
  const paper = publications.find(
    (item) => item.entryType === 'inproceedings' && item.citationKey === citationKey
  );

  if (!paper) {
    throw new Error(`Missing conference paper for ${conference}: ${citationKey}`);
  }

  return { conference, format, paper };
}

export const presentations = [
  presentation('yu2026near', 'IEEE CDC', 'Oral'),
  presentation('yu2026learning', 'NeurIPS', 'Poster'),
  presentation('yu2026primal', 'ICLR', 'Poster'),
  presentation('yu2025improved', 'RLC', 'Poster & Oral'),
];
