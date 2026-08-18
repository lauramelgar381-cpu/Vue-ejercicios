
<!--composition API-->

<script setup lang="ts">
import { ref } from 'vue'

const temaOscuro = ref(false)

function toggleTema() {
  temaOscuro.value = !temaOscuro.value
}
</script>

<template>
  <div :class="temaOscuro ? 'tema-oscuro' : 'tema-claro'" class="contenedor">
    <h2>Ejercicio 7: Toggle de Tema Oscuro/Claro</h2>
    <p>Tema actual: {{ temaOscuro ? 'Oscuro' : 'Claro' }}</p>
    <button @click="toggleTema">Cambiar tema</button>
  </div>
</template>

<style scoped>
.contenedor {
  padding: 20px;
  border-radius: 8px;
  transition: background-color 0.3s, color 0.3s;
}
.tema-claro {
  background-color: #ffffff;
  color: #111111;
}
.tema-oscuro {
  background-color: #1e1e1e;
  color: #ffffff;
}
</style>