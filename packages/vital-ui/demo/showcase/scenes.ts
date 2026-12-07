/**
 * The showcase scenes; the URL hash picks one (#settings). A hash rather
 * than ?scene= because static hosts that redirect `react.html` to `react`
 * may drop the query string; browsers keep the hash across redirects.
 */
export const SCENES = ['settings', 'projects', 'dialogs'] as const;
export type Scene = (typeof SCENES)[number];

export const sceneFromUrl = (): Scene => {
  const scene = location.hash.slice(1);
  return SCENES.find((id) => id === scene) ?? 'settings';
};
