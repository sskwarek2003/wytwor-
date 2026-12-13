import { mount } from 'svelte'
import '@fontsource/source-serif-4/400.css'
import '@fontsource/source-serif-4/400-italic.css'
import '@fontsource/source-serif-4/600.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import './app.css'
import App from './App.svelte'
import { TYTUL } from './tresci.js'

document.title = TYTUL

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
