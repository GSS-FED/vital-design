import { Agentation } from 'agentation';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { HtmlLang } from '~/components/docs/HtmlLang';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://vittal.design'),
  icons: {
    icon: {
      url: '/icon.svg',
      type: 'image/svg+xml',
      sizes: 'any',
    },
  },
};

// 字型檔來自 apps/docs 自己依賴的 @fontsource/roboto，build 時不連 Google Fonts。
// next/font/google 在 Google 回傳沒有副檔名的字型網址時會讓 next build 中斷（#47）。
// next/font/local 的 path 必須是寫死的字串（build 時靜態解析），不能用函式組字串。
const roboto = localFont({
  src: [
    {
      path: '../node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/roboto/files/roboto-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/roboto/files/roboto-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-roboto',
});

// Keep the new weight local to headings so existing semibold UI stays unchanged.
const robotoSemibold = localFont({
  src: '../node_modules/@fontsource/roboto/files/roboto-latin-600-normal.woff2',
  weight: '600',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-roboto-semibold',
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body
        className={`${roboto.variable} ${robotoSemibold.variable}`}
      >
        <HtmlLang />
        {children}
        {process.env.NODE_ENV === 'development' && <Agentation />}
      </body>
    </html>
  );
}
