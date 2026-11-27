import { mount } from 'svelte';
import DialogsScene from './dialogs/Scene.svelte';
import ProjectsScene from './projects/Scene.svelte';
import { sceneFromUrl } from './scenes';
import SettingsScene from './settings/Scene.svelte';
import './showcase.css';

const scenes = {
  settings: SettingsScene,
  projects: ProjectsScene,
  dialogs: DialogsScene,
};

mount(scenes[sceneFromUrl()], {
  target: document.getElementById('app')!,
});
