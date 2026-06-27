// js/router.js
import Home from './views/Home.js';
import Login from './views/Login.js';
import Dashboard from './views/Dashboard.js';
import Buku from './views/Buku.js';
import Kategori from './views/Kategori.js';
import Penulis from './views/Penulis.js';
import Anggota from './views/Anggota.js';
import Peminjaman from './views/Peminjaman.js';

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { requiresAuth: true },
    redirect: '/dashboard/buku',
    children: [
      { path: 'buku',       component: Buku },
      { path: 'kategori',   component: Kategori },
      { path: 'penulis',    component: Penulis },
      { path: 'anggota',    component: Anggota },
      { path: 'peminjaman', component: Peminjaman },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login');
  } else {
    next();
  }
});

export default router;
