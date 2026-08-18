<!--oposition API-->
<script>
export default {
  data() {
    return { perdioEnfoque: false }
  }
}
</script>

<template>
  <input @blur="perdioEnfoque = true" placeholder="Haz clic y luego sal" />
  <p v-if="perdioEnfoque">El campo perdió el enfoque</p>
</template>