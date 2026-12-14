<template lang="pug">
  Suspense
    img(:src="iconSrc" :alt="props.input" style="width: 100%; height: 100%;")
  template(slot="#fallback")
    | Loading...
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue"
import instantiate_lifehash from "../lib/lifehash.js"

const props = withDefaults(defineProps<{
  input: string,
  version: number
}>(),{version: 1});

const module = await instantiate_lifehash()
const iconSrc = ref("")

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read cached image"));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function computeAndCache(): Promise<void> {
  if (!props.input) {
    iconSrc.value = " ";
    return;
  }

  const hash = module.dataToHex(module.sha256(props.input));
  const imagePath = `${import.meta.env.BASE_URL}generated-avatar/v${props.version}/${hash}`;
  const imageUrl = new URL(imagePath, window.location.origin).toString();
  const cacheName = `lifehash-vue[v${props.version}]`;
  const serviceWorkerControlled = typeof navigator !== "undefined"
    && Boolean(navigator.serviceWorker?.controller);

  if (typeof caches !== "undefined") {
    try {
      const cache = await caches.open(cacheName);
      const matched = await cache.match(imageUrl);
      if (matched?.ok && matched.headers.get("Content-Type")?.startsWith("image/")) {
        iconSrc.value = serviceWorkerControlled
          ? imageUrl
          : await blobToDataUrl(await matched.blob());
        return;
      }
    } catch (error) {
      void error
    }
  }

  const src = module.makeFromUTF8(props.input, props.version, 6).src;
  if (typeof caches !== "undefined") {
    try {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`Failed to read generated image: ${response.status}`);
      }
      const cache = await caches.open(cacheName);
      await cache.put(imageUrl, response);
      iconSrc.value = serviceWorkerControlled ? imageUrl : src;
      return;
    } catch (error) {
      void error
    }
  }
  iconSrc.value = src;
}

onMounted(() => {
  computeAndCache();
});

watch(() => [props.input, props.version], () => {
  computeAndCache();
});
</script>