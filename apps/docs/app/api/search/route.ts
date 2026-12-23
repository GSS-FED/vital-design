import { createFromSource } from 'fumadocs-core/search/server';
import { createDocsTokenizer } from '~/lib/search-tokenizer';
import { source } from '~/lib/source';

export const revalidate = false;

const tokenizer = createDocsTokenizer();

export const { staticGET: GET } = createFromSource(source, {
  localeMap: {
    en: 'english',
    'zh-tw': {
      tokenizer,
    },
  },
});
