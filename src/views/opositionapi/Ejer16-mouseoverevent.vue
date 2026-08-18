<!--oposition API-->
<script>
export default {
  data() {
    return { hover: false }
  }
}
</script>

<template>
  <p :style="{ color: hover ? 'red' : 'black' }"
     @mouseover="hover = true"
     @mouseleave="hover = false">
    Pasa el mouse sobre este texto
  </p>
</template>