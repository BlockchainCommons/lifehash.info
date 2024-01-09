const ctx_pref = 'lifehash-vue'
export default {
    install: (app, options) => {

        app.runWithContext(()=> { // self.activate
            try {
                self.caches.open(ctx_pref).then(async cache => {
                    // jacks the `/lifehash-vue` URL
                    self.addEventListener('fetch', (event) => {
                        event.every((request) => {
                            if (request) {
                                if (request.url && request.url.startsWith('/lifehash-vue')) {
                                    const response = cache.match(request)
                                    console.log(response)
                                    event.respondWith(response)
                                }
                            }
                        })
                    })
                })
                return this.loadWorker()
            }
            catch (e){
                console.error(e)
            }
        })
    },
    loadWorker: () => {
        const worker = import('lifehash-vue/worker.js')
        console.log(worker)
    },
    getWorker: () => {
        const myWorker = new Worker(ctx_pref + "/worker.js");
    }

    // cache: (cache, request) => {
    //
    //         let response = await cache.match(q);
    //         if (!response) { // add result
    //             const req = new Response(props.input, {statusText: module.makeFromUTF8(props.input, props.version, 6).src})
    //             await cache.put(q, req)
    //             response = await cache.match(q)
    //         }
    //         return '' + response?.statusText
    // }
}

//     TODO: REGISTER WORKER? WHY THO
//     if ("serviceWorker" in navigator) {
//         navigator.serviceWorker
//             .register("worker.js", {
//                 scope: "./lifehash-vue/",
//             })
//             .then((registration) => {
//                 let serviceWorker;
//                 if (registration.installing) {
//                     serviceWorker = registration.installing;
//                     document.querySelector("#kind").textContent = "installing";
//                 } else if (registration.waiting) {
//                     serviceWorker = registration.waiting;
//                     document.querySelector("#kind").textContent = "waiting";
//                 } else if (registration.active) {
//                     serviceWorker = registration.active;
//                     document.querySelector("#kind").textContent = "active";
//                 }
//                 if (serviceWorker) {
//                     // logState(serviceWorker.state);
//                     serviceWorker.addEventListener("statechange", (e) => {
//                         // logState(e.target.state);
//                     });
//                 }
//             })
//             .catch((error) => {
//                 // Something went wrong during registration. The service-worker.js file
//                 // might be unavailable or contain a syntax error.
//             });
//     } else {
//         // The current browser doesn't support service workers.
//         // Perhaps it is too old or we are not in a Secure Context.
//     }
