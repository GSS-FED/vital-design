// Each scene's web.ts imports the @ui-sdk/web elements it uses and exports
// its markup (web.html).
import { sceneFromUrl } from './scenes';
import './showcase.css';

const scenes = {
  settings: () => import('./settings/web'),
  projects: () => import('./projects/web'),
  dialogs: () => import('./dialogs/web'),
};

void scenes[sceneFromUrl()]().then(({ default: markup }) => {
  document.getElementById('app')!.innerHTML = markup;
});
