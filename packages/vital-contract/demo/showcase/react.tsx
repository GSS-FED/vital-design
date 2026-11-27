import { createRoot } from 'react-dom/client';
import DialogsScene from './dialogs/Scene';
import ProjectsScene from './projects/Scene';
import { sceneFromUrl } from './scenes';
import SettingsScene from './settings/Scene';
import './showcase.css';

const scenes = {
  settings: SettingsScene,
  projects: ProjectsScene,
  dialogs: DialogsScene,
};
const Scene = scenes[sceneFromUrl()];

createRoot(document.getElementById('app')!).render(<Scene />);
