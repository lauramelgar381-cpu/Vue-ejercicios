<script setup>
import { ref, watch } from 'vue'

const valor = ref('')
const mensaje = ref('')

watch(valor, (nuevoValor) => {
  mensaje.value = `El valor cambió a: ${nuevoValor}`
})
</script>

<template>
  <input v-model="valor" placeholder="Escribe algo" />
  <p>{{ mensaje }}</p>
</template>