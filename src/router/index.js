import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PoetryDetail from '../views/PoetryDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/poetry/:id',
    name: 'PoetryDetail',
    component: PoetryDetail,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router