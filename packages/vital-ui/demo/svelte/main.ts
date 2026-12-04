import { mount } from 'svelte';
import { followDocsTheme } from '../frame';
import NotificationSettings from './NotificationSettings.svelte';

mount(NotificationSettings, {
  target: document.getElementById('app')!,
});
followDocsTheme();
