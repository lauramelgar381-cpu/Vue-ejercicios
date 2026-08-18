<!--composition API-->

<script setup lang="ts">
import { ref, computed } from 'vue'

const num1 = ref(0)
const num2 = ref(0)
const operacion = ref('suma')

const resultado = computed(() => {
  switch (operacion.value) {
    case 'suma':
      return num1.value + num2.value
    case 'resta':
      return num1.value - num2.value
    case 'multiplicacion':
      return num1.value * num2.value
    case 'division':
      return num2.value !== 0 ? num1.value / num2.value : 'No se puede dividir entre 0'
    default:
      return 0
  }
})
</script>

<template>
  <div>
    <h2>Ejercicio 6: Calculadora Sencilla</h2>

    <input type="number" v-model.number="num1" placeholder="Número 1" />
    <input type="number" v-model.number="num2" placeholder="Número 2" />

    <select v-model="operacion">
      <option value="suma">Sumar</option>
      <option value="resta">Restar</option>
      <option value="multiplicacion">Multiplicar</option>
      <option value="division">Dividir</option>
    </select>

    <p>Resultado: {{ resultado }}</p>
  </div>
</template>