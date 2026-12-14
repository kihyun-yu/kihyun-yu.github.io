import bibtexParse from 'bibtex-parse-js';
import bibtex from './Publications.bib';

export interface Publication {
  citationKey: string;
  entryType: string;
  author?: string;
  title?: string;
  url?: string;
  journal?: string;
  booktitle?: string;
  year?: string;
  award?: string;
  equalcontribution?: string;
}

export const publications: Publication[] = bibtexParse
  .toJSON(bibtex)
  .map(({ citationKey, entryType, entryTags }) => ({
    ...entryTags,
    title: entryTags.title?.replace(/{|}/g, ''),
    citationKey,
    entryType,
  }));
