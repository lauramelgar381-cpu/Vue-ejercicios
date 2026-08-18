<!--oposition API-->
<script>
export default {
  data() {
    return { mensaje: '' }
  },
  methods: {
    alPresionarEnter() {
      this.mensaje = 'Presionaste Enter'
    }
  }
}
</script>

<template>
  <input @keyup.enter="alPresionarEnter" placeholder="Presiona Enter" />
  <p>{{ mensaje }}</p>
</template>