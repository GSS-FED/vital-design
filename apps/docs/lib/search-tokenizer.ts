import { createTokenizer } from '@orama/tokenizers/mandarin';

// Use the same casing for Latin component names at index and query time.
// Keep the original document text for result labels and highlights.
export function createDocsTokenizer() {
  const tokenizer = createTokenizer();
  const tokenize = tokenizer.tokenize;
  tokenizer.tokenize = (input, ...options) =>
    tokenize(
      typeof input === 'string' ? input.toLowerCase() : input,
      ...options,
    );
  return tokenizer;
}
