<!--oposition API-->
<script>
export default {
  data() {
    return { texto: '' }
  },
  methods: {
    actualizarTexto(e) {
      this.texto = e.target.value
    }
  }
}
</script>

<template>
  <input @input="actualizarTexto" placeholder="Escribe algo" />
  <p>En pantalla: {{ texto }}</p>
</template>