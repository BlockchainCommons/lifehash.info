<template lang="pug">
  Suspense
    img(:src="icon" :alt="input" style="width: 100%; height: 100%;")
  template(slot="#fallback")
    | Loading...
</template>

<script setup lang="ts">
import {computed, defineProps, ref} from "vue";
import instantiate_lifehash from "../lib/lifehash.js";
import type {LifeHashModule} from "../lib/lifehash";

const props = withDefaults(defineProps<{
  input: string,
  version: number
}>(),{version: 1});

const module = await instantiate_lifehash()
const lifehash = ref<LifeHashModule>();

const icon = computed( () => {
  const q = module.dataToHex(module.sha256(props.input))
  // generated images from cache
  caches.open(`lifehash-vue[v${props.version}]`).then(async cache => {
    let response = await cache.match(q);
    if (!response) { // add result
      const req = new Response(props.input, {statusText: module.makeFromUTF8(props.input, props.version, 6).src})
      await cache.put(q, req)
      response = await cache.match(q)
    }
    return '' + response?.statusText
  })
  return module.makeFromUTF8(props.input, props.version, 6).src
});
</script>