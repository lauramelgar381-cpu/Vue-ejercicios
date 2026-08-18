<!--composition API-->

<script setup lang="ts">
import { ref } from 'vue'

const nuevaTarea = ref('')
const tareas = ref<string[]>([])

function agregarTarea() {
  if (nuevaTarea.value.trim() === '') return
  tareas.value.push(nuevaTarea.value)
  nuevaTarea.value = ''
}

function eliminarTarea(index: number) {
  tareas.value.splice(index, 1)
}
</script>

<template>
  <div>
    <h2>Ejercicio 5: Lista de Tareas</h2>
    <input v-model="nuevaTarea" placeholder="Nueva tarea" @keyup.enter="agregarTarea" />
    <button @click="agregarTarea">Agregar</button>

    <ul>
      <li v-for="(tarea, index) in tareas" :key="index">
        {{ tarea }}
        <button @click="eliminarTarea(index)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>