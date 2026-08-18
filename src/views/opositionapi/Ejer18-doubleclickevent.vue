<!--oposition API-->
<script>
export default {
  data() {
    return { mostrarMensaje: false }
  }
}
</script>

<template>
  <button @dblclick="mostrarMensaje = true">Doble clic aquí</button>
  <p v-if="mostrarMensaje">¡Hiciste doble clic!</p>
</template>