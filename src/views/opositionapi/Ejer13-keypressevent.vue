<!--oposition API-->
<script>
export default {
  data() {
    return { tecla: '' }
  },
  methods: {
    mostrarTecla(e) {
      this.tecla = e.key
    }
  }
}
</script>

<template>
  <input @keypress.native="mostrarTecla" placeholder="Escribe algo" />
  <p>Tecla presionada: {{ tecla }}</p>
</template>