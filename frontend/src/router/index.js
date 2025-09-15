import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import UserView from '../views/UserView.vue'
import StudentView from '../views/StudentView.vue'
import AdminView from '../views/AdminView.vue'

const router = createRouter({
  history: createWebHashHistory(),  // ✅ use hash history
  routes: [
    { path: '/', component: HomeView },
    { path: '/userPage', component: UserView },
    { path: '/studentForm', component: StudentView },
    { path: '/adminForm', component: AdminView },
  ]
})

export default router