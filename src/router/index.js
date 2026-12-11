import HomeView from '@/views/HomeView.vue'
import MovieDetailView from '@/views/MovieDetailView.vue'
import MovieManagementView from '@/views/MovieManagementView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/movies/:id',
      name: 'movie-detail',
      component: MovieDetailView
    },
    {
      path: '/movie-management',
      name: 'movie-management',
      component: MovieManagementView
    }
  ],
})

export default router
