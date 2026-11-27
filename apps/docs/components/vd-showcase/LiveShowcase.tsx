'use client';

// The live parts of the showcase page (/zh-tw/showcase). Every scene runs in
// four runtimes inside same-origin iframes (built from
// packages/vital-contract/demo/showcase). A hidden set of frames renders all
// of them; the page reads each contract part's computed style from those
// frames and compares every runtime with plain HTML, in the reader's browser.
import {
  type ReactNode,
  createContext,
  use,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  contract,
  contractComponents,
} from '~/components/contract/__data__';
import {
  STYLE_PROPERTIES,
  type SlotStyles,
  type StyleDifference,
  checkAttributes,
  contractParts,
  contractSlots,
  diffSlotStyles,
  slotStyles,
} from '../../../../packages/vital-contract/src/verify';

export const SCENES = [
  { id: 'settings', name: '帳號設定', kind: '表單' },
  { id: 'projects', name: '專案列表', kind: '工作台' },
  { id: 'dialogs', name: '刪除與通知', kind: '彈出層' },
] as const;
type Scene = (typeof SCENES)[number]['id'];

export const RUNTIMES = [
  { id: 'plain', name: '純 HTML', sub: '只有 CSS，沒有 JavaScript' },
  { id: 'react', name: 'React', sub: '@ui-sdk/react' },
  { id: 'svelte', name: 'Svelte', sub: '@ui-sdk/svelte' },
  { id: 'web', name: 'Web Components', sub: '@ui-sdk/web' },
] as const;
type Runtime = (typeof RUNTIMES)[number]['id'];
const COMPARED = RUNTIMES.filter(({ id }) => id !== 'plain');

const FRAME_WIDTH = 860;
const FRAME_HEIGHT = 660;

const frameUrl = (scene: Scene, runtime: Runtime) =>
  runtime === 'plain'
    ? `/vital-contract/demo/showcase/${scene}/plain.html`
    : `/vital-contract/demo/showcase/${runtime}.html#${scene}`;

const slots = contractSlots(contract);
const componentName = Object.fromEntries(
  contractComponents.map(({ id, name }) => [id, name]),
);

/** Components whose own slots appear on the page (see test/showcase.test.tsx). */
function componentsIn(doc: Document): string[] {
  const present = new Set(
    contractParts(doc, slots).map(([, el]) =>
      el.getAttribute('data-slot'),
    ),
  );
  return Object.entries(contract)
    .filter(([, { slots: names }]) => {
      const own = names.filter(
        (slot) => slots.get(slot)!.length === 1,
      );
      return (own.length ? own : names).some((slot) =>
        present.has(slot),
      );
    })
    .map(([id]) => id);
}

// ---- Theme: frames follow the page's dark mode ----

const syncFrameTheme = (frame: HTMLIFrameElement) =>
  frame.contentDocument?.documentElement.classList.toggle(
    'dark',
    document.documentElement.classList.contains('dark'),
  );

function useFramesFollowTheme() {
  useEffect(() => {
    const observer = new MutationObserver(() =>
      document
        .querySelectorAll<HTMLIFrameElement>('iframe[data-vd-frame]')
        .forEach(syncFrameTheme),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);
}

/**
 * An iframe that calls `onReady` once its page has loaded. Server-rendered
 * iframes can finish loading before React hydrates and attaches onLoad, so
 * this also checks on mount.
 */
function LiveFrame({
  onReady,
  title,
  ...props
}: Omit<React.ComponentProps<'iframe'>, 'onLoad' | 'title'> & {
  title: string;
  onReady: (frame: HTMLIFrameElement) => void;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const ready = useRef(onReady);
  ready.current = onReady;
  useEffect(() => {
    const frame = ref.current!;
    const fire = () => ready.current(frame);
    if (
      frame.contentDocument?.readyState === 'complete' &&
      frame.contentWindow?.location.href !== 'about:blank'
    )
      fire();
    frame.addEventListener('load', fire);
    return () => frame.removeEventListener('load', fire);
  }, []);
  return (
    <iframe ref={ref} title={title} data-vd-frame="" {...props} />
  );
}

// ---- Measuring ----

type SceneResult = {
  parts: number;
  components: string[];
  attributeIssues: number;
  runtimes: Partial<
    Record<Runtime, { parts: number; differences: StyleDifference[] }>
  >;
};

type Live = {
  results: Partial<Record<Scene, SceneResult>>;
  run: number;
  rerun: () => void;
};

const LiveContext = createContext<Live | null>(null);
const useLive = () => use(LiveContext)!;

/**
 * Waits until the frame's contract parts stop changing (runtimes mount
 * asynchronously and overlays animate in), then reads their styles.
 */
function measureWhenSettled(
  frame: HTMLIFrameElement,
  onMeasured: (styles: SlotStyles, doc: Document) => void,
) {
  let last = '';
  let stable = 0;
  const tick = () => {
    const doc = frame.contentDocument;
    if (!doc) return;
    const styles = slotStyles(doc, slots);
    const signature = JSON.stringify(styles);
    if (Object.keys(styles).length > 0 && signature === last)
      stable += 1;
    else stable = 0;
    last = signature;
    if (stable >= 2) onMeasured(styles, doc);
    else window.setTimeout(tick, 250);
  };
  window.setTimeout(tick, 400);
}

export function ShowcaseLive({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);
  const [results, setResults] = useState<Live['results']>({});
  const measured = useRef<
    Partial<Record<Scene, Partial<Record<Runtime, SlotStyles>>>>
  >({});
  // Frames from an earlier run may still report after "重新比對".
  const currentRun = useRef(0);
  useFramesFollowTheme();

  const onFrameLoad = (
    scene: Scene,
    runtime: Runtime,
    frame: HTMLIFrameElement,
  ) => {
    syncFrameTheme(frame);
    const loadedIn = currentRun.current;
    measureWhenSettled(frame, (styles, doc) => {
      if (loadedIn !== currentRun.current) return;
      const sceneStyles = (measured.current[scene] ??= {});
      sceneStyles[runtime] = styles;
      if (runtime === 'plain') {
        const { issues } = checkAttributes(doc, contract);
        setResults((previous) => ({
          ...previous,
          [scene]: {
            parts: Object.keys(styles).length,
            components: componentsIn(doc),
            attributeIssues: issues.length,
            runtimes: previous[scene]?.runtimes ?? {},
          },
        }));
      }
      const reference = sceneStyles.plain;
      if (!reference) return;
      // Compare every runtime measured so far against plain HTML.
      setResults((previous) => {
        const current = previous[scene];
        if (!current) return previous;
        const runtimes = { ...current.runtimes };
        for (const { id } of COMPARED) {
          const other = sceneStyles[id];
          if (other)
            runtimes[id] = {
              parts: Object.keys(other).length,
              differences: diffSlotStyles(reference, other),
            };
        }
        return { ...previous, [scene]: { ...current, runtimes } };
      });
    });
  };

  return (
    <LiveContext
      value={{
        results,
        run,
        rerun: () => {
          currentRun.current += 1;
          measured.current = {};
          setResults({});
          setRun((n) => n + 1);
        },
      }}
    >
      {children}
      {/* Offscreen frames: every scene in every runtime, for measuring. */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 -left-[20000px] flex"
      >
        {SCENES.flatMap(({ id: scene }) =>
          RUNTIMES.map(({ id: runtime }) => (
            <LiveFrame
              key={`${run}-${scene}-${runtime}`}
              src={frameUrl(scene, runtime)}
              title={`比對用：${scene}／${runtime}`}
              tabIndex={-1}
              width={FRAME_WIDTH}
              height={FRAME_HEIGHT}
              onReady={(frame) => onFrameLoad(scene, runtime, frame)}
            />
          )),
        )}
      </div>
    </LiveContext>
  );
}

// ---- ② The stage ----

const segment = (on: boolean) =>
  `cursor-pointer rounded-lg px-3 py-1 text-sm transition-colors ${
    on
      ? 'bg-background font-medium text-grayscale-opacity-900 shadow-sm'
      : 'text-grayscale-opacity-700 hover:text-grayscale-opacity-900'
  }`;

function RuntimeStatus({
  scene,
  runtime,
}: {
  scene: Scene;
  runtime: Runtime;
}) {
  const result = useLive().results[scene];
  if (runtime === 'plain')
    return (
      <span className="text-grayscale-opacity-500">比對基準</span>
    );
  const compared = result?.runtimes[runtime];
  if (!compared)
    return (
      <span className="text-grayscale-opacity-500">比對中…</span>
    );
  return compared.differences.length === 0 ? (
    <span className="text-success-500">✓ 與純 HTML 一致</span>
  ) : (
    <span className="text-destructive-500">
      {compared.differences.length} 處不同
    </span>
  );
}

function StageFrame({
  scene,
  runtime,
  scale,
  highlight,
}: {
  scene: Scene;
  runtime: Runtime;
  scale: number;
  highlight: string | null;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const { run } = useLive();
  const meta = RUNTIMES.find(({ id }) => id === runtime)!;

  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc?.head) return;
    doc.getElementById('vd-highlight')?.remove();
    if (!highlight) return;
    const style = doc.createElement('style');
    style.id = 'vd-highlight';
    style.textContent = `${contract[highlight].slots
      .map((slot) => `[data-slot="${slot}"]`)
      .join(
        ',',
      )} { outline: 2px solid #a855f7 !important; outline-offset: 2px; }`;
    doc.head.append(style);
  }, [highlight]);

  return (
    <div className="mx-auto w-fit max-w-full overflow-hidden rounded-xl border border-grayscale-opacity-200 bg-background">
      <div className="flex items-center justify-between gap-2 border-b border-grayscale-opacity-200 px-3 py-1.5 text-xs">
        <span className="text-grayscale-opacity-700">
          <b className="font-medium text-grayscale-opacity-900">
            {meta.name}
          </b>{' '}
          · {meta.sub}
        </span>
        <RuntimeStatus scene={scene} runtime={runtime} />
      </div>
      <div
        style={{
          width: FRAME_WIDTH * scale,
          height: FRAME_HEIGHT * scale,
        }}
        className="max-w-full overflow-hidden"
      >
        <LiveFrame
          key={`${run}-${scene}-${runtime}`}
          src={frameUrl(scene, runtime)}
          title={`${SCENES.find(({ id }) => id === scene)!.name}：${meta.name}`}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          onReady={(el) => {
            frame.current = el;
            syncFrameTheme(el);
          }}
          className="block origin-top-left border-0"
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

export function RuntimeStage() {
  const { results } = useLive();
  const [scene, setScene] = useState<Scene>('settings');
  const [runtime, setRuntime] = useState<Runtime | 'all'>('svelte');
  const [highlight, setHighlight] = useState<string | null>(null);
  // Scale the 860px scenes down to the stage's width on narrow screens.
  const view = useRef<HTMLDivElement>(null);
  const [viewWidth, setViewWidth] = useState(FRAME_WIDTH);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setViewWidth(entry.contentRect.width),
    );
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, (viewWidth - 2) / FRAME_WIDTH);
  const inScene = results[scene]?.components ?? [];
  const covered = new Set(
    Object.values(results).flatMap((result) => result.components),
  );

  return (
    <div className="grid overflow-hidden rounded-2xl border border-grayscale-opacity-200 lg:grid-cols-[1fr_15rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-grayscale-opacity-200 bg-grayscale-opacity-100 px-4 py-2.5">
          <div className="inline-flex gap-0.5 rounded-xl bg-grayscale-opacity-100 p-1">
            {SCENES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={segment(scene === id)}
                onClick={() => setScene(id)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="inline-flex gap-0.5 rounded-xl bg-grayscale-opacity-100 p-1">
            {RUNTIMES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={segment(runtime === id)}
                onClick={() => setRuntime(id)}
              >
                {name}
              </button>
            ))}
            <button
              type="button"
              className={segment(runtime === 'all')}
              onClick={() => setRuntime('all')}
            >
              四個並排
            </button>
          </div>
        </div>
        <div className="bg-grayscale-opacity-100/50 p-4">
          <div ref={view}>
            {runtime === 'all' ? (
              <div className="grid grid-cols-2 gap-3">
                {RUNTIMES.map(({ id }) => (
                  <StageFrame
                    key={id}
                    scene={scene}
                    runtime={id}
                    scale={Math.min(
                      0.5,
                      (viewWidth - 16) / 2 / FRAME_WIDTH,
                    )}
                    highlight={highlight}
                  />
                ))}
              </div>
            ) : (
              <StageFrame
                scene={scene}
                runtime={runtime}
                scale={scale}
                highlight={highlight}
              />
            )}
          </div>
        </div>
      </div>
      <aside className="border-t border-grayscale-opacity-200 p-4 text-sm lg:border-t-0 lg:border-l">
        <p className="mb-2 text-xs text-grayscale-opacity-600">
          這個場景用到（滑過會框出來）
        </p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {inScene.length === 0 ? (
            <span className="text-xs text-grayscale-opacity-500">
              載入中…
            </span>
          ) : (
            inScene.map((id) => (
              <span
                key={id}
                className="cursor-default rounded-full border border-primary-200 bg-primary-50 px-2 py-0.5 text-xs text-primary-700"
                onMouseEnter={() => setHighlight(id)}
                onMouseLeave={() => setHighlight(null)}
              >
                {componentName[id]}
              </span>
            ))
          )}
        </div>
        {SCENES.filter(({ id }) => id !== scene).map(
          ({ id, name }) => (
            <div key={id} className="mb-3">
              <p className="mb-1.5 text-xs text-grayscale-opacity-600">
                {name}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(results[id]?.components ?? []).map((component) => (
                  <button
                    key={component}
                    type="button"
                    onClick={() => setScene(id)}
                    className="cursor-pointer rounded-full border border-grayscale-opacity-200 px-2 py-0.5 text-xs text-grayscale-opacity-600 hover:text-grayscale-opacity-900"
                  >
                    {componentName[component]}
                  </button>
                ))}
              </div>
            </div>
          ),
        )}
        <p className="mt-4 text-xs text-grayscale-opacity-600">
          三個場景合計 {covered.size}／{contractComponents.length}{' '}
          個元件
        </p>
      </aside>
    </div>
  );
}

// ---- ③ Live verification ----

export function LiveVerification() {
  const { results, rerun } = useLive();
  const [open, setOpen] = useState<Scene | null>(null);
  const done = SCENES.every(({ id }) =>
    COMPARED.every(
      ({ id: runtime }) => results[id]?.runtimes[runtime],
    ),
  );
  const compared = SCENES.reduce(
    (sum, { id }) =>
      sum +
      COMPARED.reduce(
        (n, { id: runtime }) =>
          n + (results[id]?.runtimes[runtime]?.parts ?? 0),
        0,
      ),
    0,
  );
  const differences = SCENES.reduce(
    (sum, { id }) =>
      sum +
      COMPARED.reduce(
        (n, { id: runtime }) =>
          n +
          (results[id]?.runtimes[runtime]?.differences.length ?? 0),
        0,
      ),
    0,
  );
  const covered = new Set(
    Object.values(results).flatMap((result) => result.components),
  );

  return (
    <div className="self-start overflow-hidden rounded-2xl border border-grayscale-opacity-200 bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-grayscale-opacity-200 px-4 py-3">
        <b className="text-[15px] font-medium">
          現場比對 · 每個部件 {STYLE_PROPERTIES.length} 個樣式屬性
        </b>
        <button
          type="button"
          onClick={rerun}
          className="inline-flex h-8 cursor-pointer items-center rounded-full bg-[image:var(--gradient-primary-button)] px-4 text-sm font-medium text-white"
        >
          重新比對
        </button>
      </div>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-xs text-grayscale-opacity-600">
            <th className="px-4 py-2 text-left font-medium">
              場景（部件數）
            </th>
            <th className="px-3 py-2 font-medium">純 HTML</th>
            {COMPARED.map(({ id, name }) => (
              <th key={id} className="px-3 py-2 font-medium">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SCENES.map(({ id, name }) => {
            const result = results[id];
            return (
              <SceneRow
                key={id}
                name={name}
                result={result}
                open={open === id}
                onToggle={() => setOpen(open === id ? null : id)}
              />
            );
          })}
        </tbody>
      </table>
      <div className="grid grid-cols-2 gap-4 border-t border-grayscale-opacity-200 bg-grayscale-opacity-100 px-4 py-3 sm:grid-cols-4">
        <Stat value={done ? compared : '…'} label="個部件比對" />
        <Stat
          value={
            done
              ? (compared * STYLE_PROPERTIES.length).toLocaleString()
              : '…'
          }
          label="個樣式值"
        />
        <Stat
          value={done ? differences : '…'}
          label="處不一致"
          tone={done ? (differences ? 'bad' : 'good') : undefined}
        />
        <Stat
          value={
            done
              ? `${covered.size}/${contractComponents.length}`
              : '…'
          }
          label="個元件涵蓋"
        />
      </div>
    </div>
  );
}

function Stat({
  value,
  label,
  tone,
}: {
  value: ReactNode;
  label: string;
  tone?: 'good' | 'bad';
}) {
  return (
    <div>
      <b
        className={`block text-2xl leading-tight font-semibold ${
          tone === 'good'
            ? 'text-success-500'
            : tone === 'bad'
              ? 'text-destructive-500'
              : ''
        }`}
      >
        {value}
      </b>
      <span className="text-xs text-grayscale-opacity-600">
        {label}
      </span>
    </div>
  );
}

function SceneRow({
  name,
  result,
  open,
  onToggle,
}: {
  name: string;
  result: SceneResult | undefined;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr
        onClick={onToggle}
        className={`cursor-pointer border-t border-grayscale-opacity-200 ${open ? 'bg-primary-50' : 'hover:bg-grayscale-opacity-100'}`}
      >
        <td className="px-4 py-2.5">
          {open ? '▾' : '▸'} {name}（{result?.parts ?? '…'}）
        </td>
        <td className="px-3 py-2.5 text-center text-grayscale-opacity-500">
          基準
        </td>
        {COMPARED.map(({ id }) => {
          const compared = result?.runtimes[id];
          return (
            <td
              key={id}
              className={`px-3 py-2.5 text-center tabular-nums ${
                !compared
                  ? 'text-grayscale-opacity-400'
                  : compared.differences.length
                    ? 'font-medium text-destructive-500'
                    : 'text-success-500'
              }`}
            >
              {!compared
                ? '比對中…'
                : compared.differences.length
                  ? `✗ ${compared.differences.length} 處不同`
                  : `✓ ${compared.parts}/${result?.parts}`}
            </td>
          );
        })}
      </tr>
      {open && result ? (
        <tr>
          <td
            colSpan={2 + COMPARED.length}
            className="bg-primary-50/50 px-4 py-3 text-xs"
          >
            <p className="mb-1">
              {result.parts} 個部件，每個比對{' '}
              {STYLE_PROPERTIES.length} 個 computed style 屬性；VD 的
              data-* 值有{' '}
              {result.attributeIssues === 0
                ? '0 個不在 contract 裡'
                : `${result.attributeIssues} 個不在 contract 裡`}
              。
            </p>
            {COMPARED.map(({ id, name: runtime }) => {
              const differences =
                result.runtimes[id]?.differences ?? [];
              return (
                <p key={id} className="text-grayscale-opacity-700">
                  <b className="font-medium">{runtime}：</b>
                  {differences.length === 0
                    ? '全部一致'
                    : differences
                        .slice(0, 6)
                        .map(
                          ({ part, property, expected, actual }) =>
                            `${part} › ${property}（${expected ?? '—'} → ${actual ?? '—'}）`,
                        )
                        .join('；')}
                </p>
              );
            })}
          </td>
        </tr>
      ) : null}
    </>
  );
}

// ---- ③ The agent's page, checked against the contract ----

export function AgentCheck({ src }: { src: string }) {
  const { run } = useLive();
  const [result, setResult] = useState<ReturnType<
    typeof checkAttributes
  > | null>(null);

  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-grayscale-opacity-200">
        {/* The iframe keeps its 860px layout width under transform, so the
            wrapper sets the scaled size. */}
        <div
          style={{ width: FRAME_WIDTH / 2, height: 220 }}
          className="max-w-full overflow-hidden"
        >
          <LiveFrame
            key={run}
            src={src}
            title="Agent 只讀 llms.txt 做出的設定頁"
            width={FRAME_WIDTH}
            height={440}
            className="block origin-top-left border-0"
            style={{ transform: 'scale(0.5)' }}
            onReady={(el) => {
              syncFrameTheme(el);
              measureWhenSettled(el, (_, doc) =>
                setResult(checkAttributes(doc, contract)),
              );
            }}
          />
        </div>
      </div>
      <p className="mt-2 text-sm">
        {result ? (
          result.issues.length === 0 ? (
            <span className="text-success-500">
              ✓ {result.checked} 個 VD data-* 值，全部在 contract 裡
            </span>
          ) : (
            <span className="text-destructive-500">
              ✗ {result.checked} 個 data-* 值裡，
              {result.issues.length} 個不在 contract 裡：
              {result.issues
                .map(
                  ({ slot, attribute, value }) =>
                    `${slot} ${attribute}="${value}"`,
                )
                .join('、')}
            </span>
          )
        ) : (
          <span className="text-grayscale-opacity-500">檢查中…</span>
        )}
      </p>
    </div>
  );
}
