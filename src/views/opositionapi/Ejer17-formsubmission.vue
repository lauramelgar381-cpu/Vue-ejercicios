<!--oposition API-->
<script>
export default {
  data() {
    return { exito: false }
  },
  methods: {
    enviarFormulario() {
      this.exito = true
    }
  }
}
</script>

<template>
  <form @submit.prevent="enviarFormulario">
    <input type="text" placeholder="Nombre" />
    <button type="submit">Enviar</button>
  </form>
  <p v-if="exito">Formulario enviado con éxito</p>
</template>