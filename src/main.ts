import { createApp } from 'vue'
import plugin from './plugin'
import App from './components/Preview.vue'

try {
    const app = createApp(App)
    app.use(plugin)
    app.mount('#app')
} catch (error) {
    console.error('error')
    console.error(error)
}
