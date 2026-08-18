<!--composition API-->

<script setup lang="ts">
import { reactive } from 'vue'

const usuario = reactive({
  nombre: 'Laura'
})
</script>

<template>
  <div>
    <h2>Ejercicio 1: Mensaje de Bienvenida</h2>
    <p>¡Bienvenida, {{ usuario.nombre }}!</p>
    <input v-model="usuario.nombre" placeholder="Cambia el nombre" />
  </div>
</template>