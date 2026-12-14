function sendMessage(message) {
  const controller = navigator.serviceWorker?.controller
  if (!controller) return
  controller.postMessage(message)
}

export default {
  install(app, options = {}) {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

    const workerUrl = options.workerUrl || '/worker.js'
    navigator.serviceWorker.register(workerUrl).catch((error) => {
      console.error('Failed to register the LifeHash service worker', error)
    })

    window.lifehashSW = {
      ping: () => sendMessage({ type: 'PING' }),
      clearCaches: () => sendMessage({ type: 'CLEAR_CACHES' }),
      skipWaiting: () => sendMessage({ type: 'SKIP_WAITING' }),
      claim: () => sendMessage({ type: 'CLAIM' })
    }
  }
}
