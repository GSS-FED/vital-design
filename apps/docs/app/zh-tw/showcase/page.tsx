import type { Metadata } from 'next';
import { Showcase } from '~/components/vd-showcase/Showcase';

// Experimental: reached only by URL, so it stays out of search engines too.
export const metadata: Metadata = {
  title: 'Vittal Design：一套設計系統，任何 runtime',
  description:
    'Vittal Design 的 contract 從 Figma 來，在純 HTML、React、Svelte、Web Components 裡現場驗證。',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Showcase />;
}
