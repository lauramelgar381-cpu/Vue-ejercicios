<script setup>
import { ref, computed } from 'vue'

const nombre = ref('')
const apellido = ref('')

const nombreCompleto = computed(() => `${nombre.value} ${apellido.value}`.trim())
</script>

<template>
  <input v-model="nombre" placeholder="Nombre" />
  <input v-model="apellido" placeholder="Apellido" />
  <p>Nombre completo: {{ nombreCompleto }}</p>
</template>