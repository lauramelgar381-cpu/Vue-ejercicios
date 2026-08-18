<!--composition API-->
<script setup>
import { ref } from 'vue'

const condicion = ref(true)
</script>

<template>
  <button @click="condicion = !condicion">Cambiar condición</button>
  <p v-if="condicion">Mensaje A: la condición es verdadera</p>
  <p v-else>Mensaje B: la condición es falsa</p>
</template>