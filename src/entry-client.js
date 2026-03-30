import { createApp, createSSRApp } from 'vue'

import App from './App.vue'
import './styles.css'

const mountTarget = document.getElementById('app')
const shouldHydrate = Boolean(mountTarget?.firstElementChild)
const app = shouldHydrate ? createSSRApp(App) : createApp(App)

app.mount('#app')

