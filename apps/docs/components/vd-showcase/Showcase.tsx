// The experimental showcase page (/zh-tw/showcase): design system → any
// runtime → verification → what's next. Not linked from the docs sidebar.
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  agentHexColors,
  buttonTrace,
  contractStats,
} from '~/components/contract/__data__';
import { FigmaBatches } from './FigmaBatches';
import {
  AgentCheck,
  LiveVerification,
  RuntimeStage,
  ShowcaseLive,
} from './LiveShowcase';
import { agentRound } from './agent';

function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-grayscale-opacity-200 py-16"
    >
      <p className="text-sm font-semibold tracking-wider text-primary-500">
        {eyebrow}
      </p>
      <h2 className="mt-1 mb-2 text-3xl leading-tight font-bold">
        {title}
      </h2>
      <p className="mb-8 max-w-3xl text-base text-grayscale-opacity-700">
        {lead}
      </p>
      {children}
    </section>
  );
}

/** A code card in the sources → CSS trace; lines matching `mark` are highlighted. */
function TraceCard({
  title,
  code,
  mark,
}: {
  title: string;
  code: string;
  mark: RegExp;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-grayscale-opacity-200 bg-background p-4">
      <p className="mb-2 text-xs text-grayscale-opacity-500">
        {title}
      </p>
      <pre className="m-0 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-grayscale-opacity-800">
        {code
          .trimEnd()
          .split('\n')
          .map((line, index) => (
            <span
              key={index}
              className={`block ${mark.test(line) ? 'rounded bg-warning-100 dark:bg-warning-500/25' : ''}`}
            >
              {line || ' '}
            </span>
          ))}
      </pre>
    </div>
  );
}

const Arrow = () => (
  <div
    aria-hidden
    className="hidden items-center justify-center text-grayscale-opacity-500 lg:flex"
  >
    →
  </div>
);

const FUTURE = [
  {
    when: '現在',
    tone: 'text-success-500',
    title: 'Contract + 現場比對',
    body: 'Figma 規則、一份樣式表，以及跨 runtime 的 computed style 比對，就是這一頁。',
  },
  {
    when: '下一步',
    tone: 'text-primary-500',
    title: 'vd verify',
    body: 'Agent 做完 UI 自己檢查：每個 data-* 都在 contract 裡、沒有寫死的顏色。',
    concept: `$ vd verify ./src
✓ 41 個 data-* 值在 contract 內
✗ button: data-theme="danger"
  是不是要 "dangerous"？
✗ .card: color #333
  改用 --grayscale-opacity-800`,
  },
  {
    when: '下一步',
    tone: 'text-primary-500',
    title: '以 contract 為源頭',
    body: '各個 runtime 從 contract 產生，或在 CI 裡拿它驗證，就像上面的現場比對。',
  },
  {
    when: '之後',
    tone: 'text-purple-500',
    title: '任何 agent 都拿得到規則',
    body: '透過 MCP 或 llms.txt 取得 VD 的規則；Figma 改了，就變成一份 contract diff。',
  },
];

export function Showcase() {
  return (
    <main className="mx-auto w-full max-w-[1240px] px-6 pb-24">
      <div className="py-16 text-center">
        <span className="inline-block rounded-full border border-warning-200 bg-warning-100 px-3 text-xs text-warning-700">
          實驗性
        </span>
        <h1 className="mt-5 mb-4 text-4xl leading-tight font-bold sm:text-5xl">
          一套設計系統
          <br />
          <span className="bg-[image:var(--gradient-primary-button)] bg-clip-text text-transparent">
            任何 runtime，都驗證得到
          </span>
        </h1>
        <p className="mx-auto mb-7 max-w-2xl text-lg text-grayscale-opacity-700">
          Vital Design 是從 Figma 與設計規則整理出的 contract：
          <code>data-slot</code> + <code>data-*</code> →
          樣式。任何東西只要輸出這些屬性，看起來就是 Vital
          Design；這一頁會在你的瀏覽器裡現場驗證。
        </p>
        <div className="flex justify-center gap-2">
          <a
            href="#verify"
            className="inline-flex h-9 items-center rounded-full bg-[image:var(--gradient-primary-button)] px-5 text-sm font-medium text-white"
          >
            現場驗證 ↓
          </a>
          <Link
            href="/zh-tw/docs/experimental/design-system"
            className="inline-flex h-9 items-center rounded-full border border-grayscale-opacity-300 px-5 text-sm font-medium"
          >
            讀 contract
          </Link>
        </div>
      </div>

      <Section
        eyebrow="① 設計系統"
        title="兩個來源，一份 contract"
        lead="Figma 定元件長怎樣，設計師的規則定什麼時候用、怎麼用；兩者整理成同一份 contract，再變成 CSS。拿 Button 走一遍：從來源到畫面上的像素。"
      >
        <div className="grid gap-3 lg:grid-cols-[1.1fr_1.5rem_1.2fr_1.5rem_1fr]">
          {/* Two sources side by side in time: neither is derived from the other. */}
          <div className="grid min-w-0 gap-3">
            <div className="rounded-2xl bg-[#1e1e1e] p-4 text-[#ddd]">
              <p className="mb-2 text-xs text-[#999]">
                來源 · Figma：元件外觀
              </p>
              <div className="mb-3 rounded-md border border-dashed border-[#6b6b6b] py-5 text-center">
                <span className="inline-flex h-8 items-center rounded-2xl bg-[image:var(--gradient-primary-button)] px-4 text-base font-medium text-white">
                  儲存
                </span>
              </div>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
                <dt className="text-[#999]">元件</dt>
                <dd className="m-0">Button / Primary / L</dd>
                <dt className="text-[#999]">高度</dt>
                <dd className="m-0">32</dd>
                <dt className="text-[#999]">文字</dt>
                <dd className="m-0">16 / 24 · 500</dd>
                <dt className="text-[#999]">節點</dt>
                <dd className="m-0">{buttonTrace.figma}</dd>
              </dl>
            </div>
            <TraceCard
              title="來源 · 設計規則：什麼時候用、怎麼用"
              code={buttonTrace.rule}
              mark={/Primary/}
            />
          </div>
          <Arrow />
          <TraceCard
            title="support.yaml"
            code={buttonTrace.support}
            mark={/values: \[(primary|lg)/}
          />
          <Arrow />
          <TraceCard
            title="styles/button.css"
            code={buttonTrace.css}
            mark={/data-size='lg'|height: 32px/}
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-10">
          {[
            [contractStats.components, '個元件在 contract 裡'],
            [contractStats.rules, '份設計規則，contract 對齊同一版'],
            [1, '份 CSS，不綁 runtime'],
            [
              contractStats.notDecided,
              '行標成還沒決定：列出來，不用猜的',
            ],
          ].map(([value, label]) => (
            <div key={label}>
              <b className="block text-3xl leading-tight">{value}</b>
              <span className="text-sm text-grayscale-opacity-700">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <ShowcaseLive>
        <Section
          eyebrow="② 任何 runtime"
          title="行為自己選，樣式都一樣"
          lead={`Contract 只是 CSS，行為可以來自任何會輸出這些屬性的東西。三個真實場景放進全部 ${contractStats.components} 個元件，每個場景都在四種 runtime 裡現場執行；純 HTML 沒有 JavaScript，看得到但不能操作。`}
        >
          <RuntimeStage />
          <div className="mt-3 grid grid-cols-2 gap-3 text-center text-sm text-grayscale-opacity-600 sm:grid-cols-4">
            {[
              'Radix + VD CSS',
              '自己寫的元件',
              'Agent 生成的 HTML',
              'Vue · Solid（尚未測試）',
            ].map((text) => (
              <div
                key={text}
                className="rounded-xl border border-dashed border-grayscale-opacity-300 px-3 py-2"
              >
                {text}
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="verify"
          eyebrow="③ 驗證"
          title="不用相信我們，現場量給你看"
          lead="這一頁讀出上面每個場景、每個 runtime 裡每個部件的 computed style，和純 HTML 比對。旁邊還有兩種驗證：和 Figma 比，以及只給 agent 文件，看它做不做得對。"
        >
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
            <LiveVerification />
            <div className="flex min-w-0 flex-col gap-5">
              <FigmaBatches />
              <div className="rounded-2xl border border-grayscale-opacity-200 bg-background p-4">
                <div className="mb-3 flex items-center justify-between">
                  <b className="text-[15px] font-medium">
                    Agent 只讀 llms.txt
                  </b>
                  <span className="text-xs text-grayscale-opacity-500">
                    第 {agentRound.round} 輪
                  </span>
                </div>
                <AgentCheck src="/vital-contract/demo/showcase/agent.html" />
                <p className="mt-1 text-sm">
                  {agentHexColors === 0 ? (
                    <span className="text-success-500">
                      ✓ 原始碼沒有寫死的色碼
                    </span>
                  ) : (
                    <span className="text-destructive-500">
                      ✗ 原始碼有 {agentHexColors} 個寫死的色碼
                    </span>
                  )}
                </p>
                <ol className="mt-3 mb-0 list-decimal pl-5 text-xs text-grayscale-opacity-700">
                  {agentRound.history.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Section>
      </ShowcaseLive>

      <Section
        eyebrow="④ 接下來"
        title="Contract 本身就是產品"
        lead="現在 contract 由測試檢查。接下來，由它去檢查其他東西：agent 的產出、各個 runtime，以及 Figma 本身。"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FUTURE.map(({ when, tone, title, body, concept }) => (
            <div
              key={title}
              className="rounded-2xl border border-grayscale-opacity-200 bg-gradient-to-b from-background to-primary-50/40 p-4"
            >
              <p
                className={`text-xs font-semibold tracking-wider ${tone}`}
              >
                {when}
              </p>
              <h3 className="mt-1 mb-1.5 text-lg font-semibold">
                {title}
              </h3>
              <p className="mb-3 text-sm text-grayscale-opacity-700">
                {body}
              </p>
              {concept ? (
                <>
                  <pre className="m-0 rounded-lg bg-[#0d1117] p-2.5 font-mono text-[10.5px] leading-normal whitespace-pre-wrap text-[#c9d1d9]">
                    {concept}
                  </pre>
                  <p className="mt-1 mb-0 text-[11px] text-grayscale-opacity-500">
                    概念畫面，尚未實作
                  </p>
                </>
              ) : null}
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-4 border-t border-grayscale-opacity-200 pt-10 sm:grid-cols-2">
        <Link
          href="/zh-tw/docs/experimental/design-system"
          className="rounded-2xl border border-grayscale-opacity-200 p-4 hover:bg-grayscale-opacity-100"
        >
          <b className="mb-1 block">Vital Design 設計系統（CSS）→</b>
          <span className="text-sm text-grayscale-opacity-700">
            Tokens、data-slot contract、support.yaml、設計規則 與
            llms.txt。不綁任何 runtime。
          </span>
        </Link>
        <Link
          href="/zh-tw/docs/experimental/ui-sdk"
          className="rounded-2xl border border-grayscale-opacity-200 p-4 hover:bg-grayscale-opacity-100"
        >
          <b className="mb-1 block">Vital Design + ui-sdk →</b>
          <span className="text-sm text-grayscale-opacity-700">
            其中一種 runtime：React、Svelte、Web Components 的
            binding，以及 SplitButton primitive。
          </span>
        </Link>
      </div>
    </main>
  );
}
