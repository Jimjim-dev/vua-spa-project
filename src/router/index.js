import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue'; // Corrected import
import AboutView from '../views/AboutView.vue'; // Corrected import

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView, // Update component name
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView, // Update component name
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
