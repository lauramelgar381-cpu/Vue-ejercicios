<!--oposition API-->
<script>
export default {
  data() {
    return { mensaje: '' }
  },
  methods: {
    manejarClick() {
      this.mensaje = 'Clic manejado, comportamiento por defecto evitado'
    }
  }
}
</script>

<template>
  <button @click.prevent="manejarClick">Click aquí</button>
  <p>{{ mensaje }}</p>
</template>