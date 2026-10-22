import { createApp } from 'vue'
import * as icons from '@coreui/icons'
import '../../vanilla/origin/dist/css/coreui.css'
import './assets/compat.css'
import App from './App.vue'
import router from './router/index.js'

const app = createApp(App)

// CIcon looks icons up by name via inject('icons')
app.provide('icons', icons)
app.use(router)
app.mount('#app')
