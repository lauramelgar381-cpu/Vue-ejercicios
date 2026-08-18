<!--composition API-->

<script setup lang="ts">
import { ref, computed } from 'vue'

const terminoBusqueda = ref('')
const elementos = ref<string[]>(['Manzana', 'Banana', 'Cereza', 'Durazno', 'Fresa', 'Guayaba'])

const elementosFiltrados = computed(() => {
  return elementos.value.filter((el) =>
    el.toLowerCase().includes(terminoBusqueda.value.toLowerCase())
  )
})
</script>

<template>
  <div>
    <h2>Ejercicio 11: Filtrar una Lista</h2>
    <input v-model="terminoBusqueda" placeholder="Buscar..." />

    <ul>
      <li v-for="(el, index) in elementosFiltrados" :key="index">
        {{ el }}
      </li>
    </ul>
  </div>
</template>