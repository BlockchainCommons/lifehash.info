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

## Plugin registration (in main.js)
Enables serviceworker to cache generated icons. 
```js
import { createApp } from 'vue'
import App from './App.vue'
import {plugin} from 'lifehash-vue';

createApp(App)
    .use(plugin)
    .mount('#app')
```

### Options




## Example results
See a live demo on [codesandbox](https://codesandbox.io/s/nifty-matan-uz63kq?file=/src/App.vue).

| Version | Description           | Samples                                |
|---------|-----------------------|---------------------------------------|
| 0       | Version 1             | ![0](samples/version1.jpeg)           | 
| 1       | Version 2             | ![1](samples/version2.jpeg)           | 
| 2       | Version 2 - Detailed  | ![2](samples/detailed.jpeg)           | 
| 3       | Fiducial              | ![3](samples/fiducial.jpeg)           | 
| 4       | Fiducial - Monochrome | ![4](samples/grayscale-fiducial.jpeg) |

### Note
Original implementation (used, without edits) is subject to [patent clause](LICENSE.md); extensions in this fork are not associated with Blockchain Commons, LLC.
