<!--composition API-->
<script setup>
import { ref } from 'vue'

const valorInput = ref('')

function mostrarAlerta() {
  alert(valorInput.value)
}
</script>

<template>
  <input v-model="valorInput" placeholder="Escribe algo" />
  <button @click="mostrarAlerta">Mostrar en alerta</button>
</template>