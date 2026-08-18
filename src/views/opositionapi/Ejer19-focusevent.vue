<!--oposition API-->
<script>
export default {
  data() {
    return { enfocado: false }
  }
}
</script>

<template>
  <input @focus="enfocado = true" placeholder="Haz clic aquí" />
  <p v-if="enfocado">El campo recibió el enfoque</p>
</template>

