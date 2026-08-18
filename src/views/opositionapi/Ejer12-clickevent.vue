<!--oposition API-->
<script>
export default {
  data() {
    return { texto: 'Texto inicial' }
  },
  methods: {
    cambiarTexto() {
      this.texto = '¡Cambiaste el texto!'
    }
  }
}
</script>

<template>
  <button @click="cambiarTexto">Cambiar texto</button>
  <p>{{ texto }}</p>
</template>