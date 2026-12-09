![0](samples/lifehash-favicon.png)
# lifehash-vue 
Vue.js plugin for [LifeHash](https://github.com/BlockchainCommons/lifehash.info) WASM powered [identicons](https://en.wikipedia.org/wiki/Identicon).

## Installation
```
npm i lifehash-vue --save
```

## Usage
Provided async Vue component can be used in a template.
```vue
<template>
    <Identicon input="Hello, world!" />
</template>

<script setup>
import { Identicon } from 'lifehash-vue';
</script>

```
### Props
Following props are available:

| Name | Type | Description                             |
| ---- | ---- |-----------------------------------------|
| input | String | Input string to hash                    |
| version | Number | Version of LifeHash to use (Default: 1) |

## Plugin registration
Generation uses WASM and can take time on slower hardware. Generated images are cached in the browser's Cache Storage, in a cache named `lifehash-vue[v<version>]` and keyed by the SHA-256 hash of the input. A cache hit skips image generation. Cache misses are rendered and stored as image responses.

When the service worker controls the page, the component loads cached images from `/generated-avatar/v<version>/<image-hash>`, which the worker responds to from Cache Storage. Until the worker controls the page, the component uses the generated data URL directly. Cache entries have no automatic expiration or LRU eviction; use `lifehashSW.clearCaches()` to clear them.
```js
import { createApp } from 'vue'
import App from './App.vue'
import {plugin} from 'lifehash-vue';

createApp(App)
    .use(plugin)
    .mount('#app')
```

### Options

### Debugging the Service Worker cache
When using the plugin, a service worker (`/worker.js`, sourced from `public/worker.js`) is registered automatically. You can use the following helpers from the browser console to debug caching issues:

- lifehashSW.ping() — verify the SW is alive (responds with version).
- lifehashSW.clearCaches() — clear all lifehash-vue caches.
- lifehashSW.skipWaiting() — force the newly installed SW to become active.
- lifehashSW.claim() — claim uncontrolled clients immediately.

The plugin registration is silent except for browser network or service-worker errors.

## Example results

| Version | Description           | Samples                                |
|---------|-----------------------|---------------------------------------|
| 0       | Version 1             | ![0](samples/version1.jpeg)           | 
| 1       | Version 2             | ![1](samples/version2.jpeg)           | 
| 2       | Version 2 - Detailed  | ![2](samples/detailed.jpeg)           | 
| 3       | Fiducial              | ![3](samples/fiducial.jpeg)           | 
| 4       | Fiducial - Monochrome | ![4](samples/grayscale-fiducial.jpeg) |

### Note
Original implementation (used, without edits) is subject to [patent clause](LICENSE.md); extensions in this fork are not associated with Blockchain Commons, LLC.
