// js/views/Login.js
import api from '../axios.js';

export default {
  name: 'Login',
  template: /*html*/`
  <div class="min-h-screen flex bg-navy-950">

    <!-- Kiri: Foto + overlay -->
    <div class="hidden md:flex flex-1 relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1400&q=85"
        alt="Library"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-br from-navy-950/90 via-navy-900/80 to-navy-800/70"></div>
      <div class="absolute inset-0" style="background: radial-gradient(ellipse at bottom left, rgba(245,158,11,0.15) 0%, transparent 60%);"></div>

      <div class="relative z-10 flex flex-col justify-between p-12 w-full">
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-gold">
            <span class="text-navy-950 text-lg"></span>
            <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="w-5 h-5"/>
          </div>
          <span class="font-display font-bold text-white text-xl tracking-wide">E-Library</span>
        </div>

        <!-- Center content -->
        <div>
          <div class="w-12 h-0.5 bg-gold-500 mb-8 rounded-full"></div>
          <blockquote class="text-navy-100 text-2xl font-display font-semibold leading-snug mb-4 max-w-sm">
            "Sebuah ruangan tanpa buku ibarat tubuh tanpa jiwa."
          </blockquote>
          <p class="text-navy-400 text-sm">— Marcus Tullius Cicero</p>
        </div>

        <!-- Stats row -->
        <div class="flex gap-4">
          <div v-for="s in statList" :key="s.label"
            class="glass rounded-2xl px-5 py-4 flex-1 text-center">
            <p class="text-2xl font-bold text-gold-gradient">{{ s.value }}</p>
            <p class="text-navy-400 text-xs mt-0.5">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Kanan: Form -->
    <div class="flex-1 flex items-center justify-center px-6 py-12 bg-white">
      <div class="w-full max-w-md">

        <!-- Mobile logo -->
        <div class="md:hidden flex items-center gap-2 mb-10">
          <div class="w-9 h-9 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center">
            <span class="text-navy-950"></span>
            <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="w-5 h-5"/>
          </div>
          <span class="font-display font-bold text-navy-900 text-lg">E-Library</span>
        </div>

        <!-- Heading -->
        <div class="mb-8">
          <h2 class="text-3xl font-display font-bold text-navy-900 mb-1">Selamat Datang</h2>
          <p class="text-gray-400 text-sm">Masuk ke panel administrator E-Library</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="login" class="space-y-5">

          <!-- Username -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Username</label>
            <div class="relative">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <input v-model="username" type="text" required placeholder="Masukkan username"
                class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 focus:bg-white transition" />
            </div>
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div class="relative">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <input v-model="password" :type="showPass ? 'text' : 'password'" required placeholder="Masukkan password"
                class="w-full pl-11 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 focus:bg-white transition" />
              <button type="button" @click="showPass = !showPass"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy-600 transition">
                <svg v-if="!showPass" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Remember -->
          <div class="flex items-center gap-2">
            <input type="checkbox" v-model="remember" id="rem"
              class="w-4 h-4 rounded border-gray-300 accent-navy-700" />
            <label for="rem" class="text-sm text-gray-500 cursor-pointer">Ingat saya</label>
          </div>

          <!-- Error -->
          <div v-if="error"
            class="flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
            <svg class="w-4 h-4 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
            </svg>
            {{ error }}
          </div>

          <!-- Button -->
          <button type="submit" :disabled="isLoading"
            class="w-full bg-navy-800 text-white font-bold py-4 rounded-xl hover:bg-navy-900 transition shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            <svg v-if="isLoading" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            <span>{{ isLoading ? 'Memproses...' : 'Masuk ke Dashboard' }}</span>
          </button>
        </form>

        <div class="text-center mt-6">
          <router-link to="/" class="text-sm text-navy-600 hover:text-gold-600 font-medium transition">
            ← Kembali ke Halaman Utama
          </router-link>
        </div>

        <p class="text-center text-xs text-gray-400 mt-10">&copy; 2026 E-Library. All rights reserved.</p>
      </div>
    </div>
  </div>
  `,
  data() {
    return {
      username: '', password: '', error: '', isLoading: false, showPass: false, remember: false,
      statList: [
        { label: 'Koleksi Buku', value: '500+' },
        { label: 'Kategori', value: '10+' },
        { label: 'Anggota', value: '200+' },
      ],
    };
  },
  methods: {
    async login() {
      this.error = '';
      this.isLoading = true;
      try {
        const res = await api.post('/login', { username: this.username, password: this.password });
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('username', res.data.username);
        this.$router.push('/dashboard');
      } catch (err) {
        this.error = err.response?.data?.message || 'Tidak dapat terhubung ke server.';
      } finally {
        this.isLoading = false;
      }
    },
  },
};