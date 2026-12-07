import '@fed/vital-ui/tokens.css';
import '@fed/vital-ui/styles.css';
import { mount } from 'svelte';
import App from './App.svelte';

mount(App, { target: document.getElementById('app')! });
