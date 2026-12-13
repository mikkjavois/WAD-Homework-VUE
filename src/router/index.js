import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/signup',
    name: 'signup',
    component: () => import('../views/SignUpView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: () => import('../views/ContactsView.vue')
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: () => import('../views/AddPostView.vue')
  },
  {
    path: '/post/:id',
    name: 'post',
    component: () => import('../views/EditPostView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
