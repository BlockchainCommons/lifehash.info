![LifeHash](samples/lifehash-favicon.png)
# lifehash-vue

Vue 3 plugin for [LifeHash](https://github.com/BlockchainCommons/lifehash.info) WASM-powered [identicons](https://en.wikipedia.org/wiki/Identicon).

## Overview

`lifehash-vue` provides a simple way to integrate LifeHash identicons into Vue 3 applications. It uses a WebAssembly (WASM) implementation for fast generation and includes a Service Worker for efficient browser-side caching.

### Features
- **Vue 3 Component**: Easy-to-use `<Identicon />` component.
- **WASM Powered**: High-performance image generation.
- **Service Worker Caching**: Automatically caches generated images to improve performance on subsequent loads.
- **Multiple Versions**: Supports various LifeHash versions (V1, V2, Fiducial, etc.).

## Requirements

- **Node.js**: >= 18.x (Recommended)
- **npm**: Package manager used for dependencies and scripts.
- **Vue.js**: ^3.2.37 (Peer dependency)

## Setup and Installation

### 1. Install via npm
```bash
npm i lifehash-vue --save
```

### 2. Plugin Registration
Register the plugin in your main entry file (e.g., `main.ts`). This registers the Service Worker and sets up global helpers.

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import { plugin } from 'lifehash-vue';

createApp(App)
    .use(plugin, {
        // Optional: path to your worker.js if not at root
        // workerUrl: '/custom-path/worker.js'
    })
    .mount('#app')
```

**Note:** For the Service Worker to function, you must ensure `worker.js` is accessible at the root of your public directory (or provide the correct `workerUrl`).

## Usage

Use the provided `Identicon` component in your templates.

```vue
<template>
    <Identicon input="Hello, world!" :version="1" />
</template>

<script setup>
import { Identicon } from 'lifehash-vue';
</script>
```

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `input` | `String` | (Required) | The input string to hash and generate an icon for. |
| `version` | `Number` | `1` | Version of LifeHash to use. |

## Scripts

The following scripts are available in `package.json`:

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the library for production.
- `npm run build:preview`: Builds the preview demo for GitHub Pages.
- `npm run preview`: Previews the demo build locally.
- `npm run prepack`: Automatically runs `build` before the package is packed for publishing.
- `build_wasm.sh`: (Shell script) Builds the underlying WASM module (requires `bc-lifehash` repo).

The preview demo is deployed to GitHub Pages when changes are pushed to `master`.

## Project Structure

```text
.
├── dist/               # Compiled library files (UMD, ESM, Types)
├── public/             # Static assets
│   └── worker.js       # Service Worker script
├── src/                # Source code
│   ├── components/     # Vue components (Identicon, render)
│   ├── lib/            # LifeHash WASM wrappers and types
│   ├── plugin.js       # Vue plugin installation logic
│   └── export.js       # Main library entry point
├── wasm/               # WebAssembly source and build tools
├── samples/            # Example images for documentation
├── build_wasm.sh       # Script to rebuild WASM module
├── package.json        # Project configuration and dependencies
└── tsconfig.json       # TypeScript configuration
```

## Environment Variables

Currently, this project does not use any specific environment variables for its operation.

## Tests

- [ ] TODO: Implement automated unit and integration tests.
- Currently, verification is done manually via the `dev` and `preview` scripts.

## Caching and Debugging

The plugin uses a Service Worker to cache generated images in the browser's Cache Storage (named `lifehash-vue[v<version>]`).

You can use the following helpers from the browser console to debug caching issues:

- `lifehashSW.ping()` — Verify the SW is alive.
- `lifehashSW.clearCaches()` — Clear all `lifehash-vue` caches.
- `lifehashSW.skipWaiting()` — Force a newly installed SW to become active.
- `lifehashSW.claim()` — Claim uncontrolled clients immediately.

## License

Original implementation is subject to the [patent clause](LICENSE.md); extensions in this fork are not associated with Blockchain Commons, LLC. Refer to `LICENSE.md` for full details.
