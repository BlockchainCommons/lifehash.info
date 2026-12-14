import { createApp } from 'vue'
import { plugin } from './export.js'
import App from './components/Preview.vue'

try {
    const app = createApp(App)
    app.use(plugin, {
        workerUrl: `${import.meta.env.BASE_URL}worker.js`
    })
    app.mount('#app')
} catch (error) {
    console.error('error')
    console.error(error)
}
