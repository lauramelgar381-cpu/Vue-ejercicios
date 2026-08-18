import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/ejercicio1' },
    { path: '/ejercicio1', name: 'ej1', component: () => import('../views/compositionapi/Ejer1-bienvenida.vue') },
    { path: '/ejercicio2', name: 'ej2', component: () => import('../views/compositionapi/Ejer2-contador.vue') },
    { path: '/ejercicio3', name: 'ej3', component: () => import('../views/compositionapi/Eje3-mostrarocultar.vue') },
    { path: '/ejercicio4', name: 'ej4', component: () => import('../views/compositionapi/Ejer4-eventos.vue') },
    { path: '/ejercicio5', name: 'ej5', component: () => import('../views/compositionapi/Ejer5-lista.vue') },
    { path: '/ejercicio6', name: 'ej6', component: () => import('../views/compositionapi/Ejer6-calculadora.vue') },
    { path: '/ejercicio7', name: 'ej7', component: () => import('../views/compositionapi/Ejer7-toggle.vue') },
    { path: '/ejercicio8', name: 'ej8', component: () => import('../views/compositionapi/Ejer8-renderizar.vue') },
    { path: '/ejercicio9', name: 'ej9', component: () => import('../views/compositionapi/Ejer9-computedproperties.vue') },
    { path: '/ejercicio10', name: 'ej10', component: () => import('../views/compositionapi/Ejer10-watchers.vue') },
    { path: '/ejercicio11', name: 'ej11', component: () => import('../views/compositionapi/Ejer11-filtrarlista.vue') },
    { path: '/ejercicio12', name: 'ej12', component: () => import('../views/opositionapi/Ejer12-clickevent.vue') },
    { path: '/ejercicio13', name: 'ej13', component: () => import('../views/opositionapi/Ejer13-keypressevent.vue') },
    { path: '/ejercicio14', name: 'ej14', component: () => import('../views/opositionapi/Ejer14-enterkeyevent.vue') },
    { path: '/ejercicio15', name: 'ej15', component: () => import('../views/opositionapi/Ejer15-eventmodifiers.vue') },
    { path: '/ejercicio16', name: 'ej16', component: () => import('../views/opositionapi/Ejer16-mouseoverevent.vue') },
    { path: '/ejercicio17', name: 'ej17', component: () => import('../views/opositionapi/Ejer17-formsubmission.vue') },
    { path: '/ejercicio18', name: 'ej18', component: () => import('../views/opositionapi/Ejer18-doubleclickevent.vue') },
    { path: '/ejercicio19', name: 'ej19', component: () => import('../views/opositionapi/Ejer19-focusevent.vue') },
    { path: '/ejercicio20', name: 'ej20', component: () => import('../views/opositionapi/Ejer20-blurevent.vue') },
    { path: '/ejercicio21', name: 'ej21', component: () => import('../views/opositionapi/Ejer21-inputevent.vue') },
  ],
})

export default router