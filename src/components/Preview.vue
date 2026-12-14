<script setup lang="ts">
import Identicon from './Identicon.vue'
const examples = [
   'Hello, world!', 'Life Hash'
]
// add 100 more examples
for (let i = 0; i < 100; i++) {
  examples.push(`Example ${i}` )
}
</script>

<template lang="pug">
  h1 LifeHash Vue
  section(v-for="example in examples" :key="example")
    h2 {{ example }}
    .icon
      Identicon(:input="example")
</template>

<style lang="stylus" scoped>
section
  margin-bottom 2rem
  float left
section.icon
  //width 200px
  display inline-block
  margin 1rem
  padding 1rem
  border 1px solid #ccc
  border-radius 8px
  text-align center
</style>