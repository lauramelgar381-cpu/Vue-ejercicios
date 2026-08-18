<!--composition API-->

<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)

function toggleMensaje() {
  visible.value = !visible.value
}
</script>

<template>
  <div>
    <h2>Ejercicio 3: Mostrar y Ocultar un Mensaje</h2>
    <button @click="toggleMensaje">
      {{ visible ? 'Ocultar' : 'Mostrar' }} mensaje
    </button>
    <p v-if="visible">¡Este es el mensaje que aparece y desaparece!</p>
  </div>
</template>