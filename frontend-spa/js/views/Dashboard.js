// js/views/Dashboard.js

export default {
  name: 'Dashboard',
  template: /*html*/`
  <div class="flex min-h-screen" style="background: linear-gradient(135deg, #0f1640 0%, #1a2560 40%, #0f1640 100%);">

    <!-- ===== SIDEBAR GLASSMORPHISM ===== -->
    <aside class="w-64 flex flex-col fixed h-screen z-30 glass-dark border-r border-white/5">

      <!-- Logo -->
      <div class="px-6 py-6 border-b border-white/5">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-gold">
            
            <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="w-5 h-5"/>
          </div>
          <div>
            <p class="font-display font-bold text-white text-base leading-none">E-Library</p>
            <p class="text-navy-400 text-xs mt-0.5">Admin Panel</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p class="text-navy-600 text-xs font-bold uppercase tracking-widest px-3 mb-4">Menu</p>

        <router-link
          v-for="item in navItems" :key="item.to"
          :to="item.to"
          class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-navy-400 hover:bg-white/5 hover:text-gold-400 transition border-l-3 border-transparent">
          <span class="text-base w-5 text-center flex-shrink-0">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <!-- User + Logout -->
      <div class="px-4 py-4 border-t border-white/5">
        <div class="flex items-center gap-3 px-3 py-3 glass rounded-xl mb-3">
          <div class="w-8 h-8 bg-gradient-to-br from-navy-600 to-navy-700 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {{ initial }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white text-xs font-semibold truncate">{{ username }}</p>
            <p class="text-navy-500 text-xs">Administrator</p>
          </div>
        </div>
        <button @click="logout"
          class="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition text-sm font-medium">
          <span class="text-base">🚪</span> Logout
        </button>
      </div>
    </aside>

    <!-- ===== MAIN ===== -->
    <div class="flex-1 ml-64 flex flex-col min-h-screen">

      <!-- Topbar -->
      <header class="glass-dark border-b border-white/5 px-8 py-4 sticky top-0 z-20 flex items-center justify-between">
        <div>
          <p class="text-white font-semibold text-sm">Selamat datang, {{ username }} 👋</p>
          <p class="text-navy-500 text-xs mt-0.5">{{ today }}</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 glass rounded-full flex items-center justify-center text-navy-400 hover:text-gold-400 transition cursor-pointer text-sm">
            ⚙️
          </div>
          <div class="h-7 w-px bg-white/10"></div>
          <div class="flex items-center gap-2.5 glass rounded-full pl-2 pr-4 py-1.5">
            <div class="w-7 h-7 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-navy-950 text-xs font-bold flex-shrink-0">
              {{ initial }}
            </div>
            <div class="leading-tight">
              <p class="text-white text-xs font-semibold">{{ username }}</p>
              <p class="text-navy-400 text-xs">Admin</p>
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 p-8">
        <router-view></router-view>
      </main>
    </div>
  </div>
  `,
  data() {
    return {
      username: localStorage.getItem('username') || 'Admin',
      navItems: [
        { to: '/dashboard/buku',       icon: '', label: 'Data Buku' },
        { to: '/dashboard/kategori',   icon: '', label: 'Kategori' },
        { to: '/dashboard/penulis',    icon: '',  label: 'Penulis / Penerbit' },
        { to: '/dashboard/anggota',    icon: '', label: 'Anggota' },
        { to: '/dashboard/peminjaman', icon: '', label: 'Peminjaman' },
      ],
    };
  },
  computed: {
    initial() { return (this.username || 'A').charAt(0).toUpperCase(); },
    today() {
      return new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    },
  },
  methods: {
    logout() {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      this.$router.push('/login');
    },
  },
};