<template lang="pug">
.icon
  Suspense
    Render(v-bind="props")
  template(slot="#fallback")
    | Loading...
</template>

<script setup lang="ts">
import type { LifeHashVersion } from "../lib/lifehash.types"
import Render from "./render.vue";

// take a string as the input for the generator
const props = withDefaults(defineProps<{
  input: string,
  version?: LifeHashVersion
}>(),{version: 1});
</script>