<script setup lang="ts">
const ejercicios = [
  { path: '/ejercicio1', label: '1. Bienvenida' },
  { path: '/ejercicio2', label: '2. Contador' },
  { path: '/ejercicio3', label: '3. Mostrar/Ocultar' },
  { path: '/ejercicio4', label: '4. Eventos' },
  { path: '/ejercicio5', label: '5. Lista de Tareas' },
  { path: '/ejercicio6', label: '6. Calculadora' },
  { path: '/ejercicio7', label: '7. Toggle Tema' },
  { path: '/ejercicio8', label: '8. Renderizar Condicional' },
  { path: '/ejercicio9', label: '9. Computed Properties' },
  { path: '/ejercicio10', label: '10. Watchers' },
  { path: '/ejercicio11', label: '11. Filtrar Lista' },
  { path: '/ejercicio12', label: '12. Click Event' },
  { path: '/ejercicio13', label: '13. Key Press Event' },
  { path: '/ejercicio14', label: '14. Enter Key Event' },
  { path: '/ejercicio15', label: '15. Event Modifiers' },
  { path: '/ejercicio16', label: '16. Mouse Over Event' },
  { path: '/ejercicio17', label: '17. Form Submission' },
  { path: '/ejercicio18', label: '18. Double Click Event' },
  { path: '/ejercicio19', label: '19. Focus Event' },
  { path: '/ejercicio20', label: '20. Blur Event' },
  { path: '/ejercicio21', label: '21. Input Event' },
]
</script>

<template>
  <div class="layout">
    <nav class="menu">
      <router-link
        v-for="ej in ejercicios"
        :key="ej.path"
        :to="ej.path"
      >
        {{ ej.label }}
      </router-link>
    </nav>
    <main class="contenido">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}
.menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  width: 220px;
  border-right: 1px solid #ccc;
}
.menu a {
  text-decoration: none;
  color: #333;
}
.menu a.router-link-active {
  font-weight: bold;
  color: #42b883;
}
.contenido {
  flex: 1;
  padding: 24px;
}
</style>