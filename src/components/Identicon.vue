<template lang="pug">
// a vue component wrapper for Lifehash icons <https://github.com/BlockchainCommons/lifehash.info>
img(:src="icon" :alt="input")
</template>

<script setup lang="ts">
import {computed, defineProps, onMounted, ref} from "vue";
import type { LifeHashVersion } from "../lib/lifehash.types"
import instantiate_lifehash from "../lib/lifehash.js";
import type {LifeHashModule} from "../lib/lifehash";

// take a string as the input for the generator
const props = withDefaults(defineProps<{
  input: string,
  version?: LifeHashVersion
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
