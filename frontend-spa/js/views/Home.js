// js/views/Home.js
import api from '../axios.js';

export default {
  name: 'Home',
  template: /*html*/`
  <div class="min-h-screen bg-navy-950">

    <!-- ===== NAVBAR ===== -->
    <nav class="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div class="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-to-br from-black to-gold-600 rounded-xl flex items-center justify-center shadow-gold">
            <span class="text-navy-950 text-base"></span>
            <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="w-5 h-5"/>
          </div>
          <span class="font-display font-bold text-white text-lg tracking-wide">E-Library</span>
        </div>

        <div class="hidden md:flex items-center gap-8">
          <a v-for="m in menus" :key="m.href" :href="m.href"
            class="text-sm font-medium text-navy-200 hover:text-gold-400 transition">
            {{ m.label }}
          </a>
        </div>

        <div class="flex items-center gap-3">
          <div class="hidden md:flex items-center bg-navy-800/60 rounded-full px-3 py-2 gap-2">
            <svg class="w-3.5 h-3.5 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input v-model="search" type="text" placeholder="Cari buku..."
              class="bg-transparent text-xs text-white placeholder-navy-400 outline-none w-32" />
          </div>
          <router-link to="/login"
            class="bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 text-sm font-bold px-5 py-2.5 rounded-full shadow-gold hover:shadow-lg transition">
            Login Admin
          </router-link>
        </div>
      </div>
    </nav>

    <!-- ===== HERO ===== -->
    <section class="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      <!-- Background layers -->
      <div class="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"></div>
      <div class="absolute inset-0" style="background: radial-gradient(ellipse at 70% 50%, rgba(245,158,11,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(82,105,224,0.15) 0%, transparent 50%);"></div>
      <!-- Grid pattern -->
      <div class="absolute inset-0 opacity-5" style="background-image: linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px); background-size: 60px 60px;"></div>
      <!-- Glow orbs -->
      <div class="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-1/4 left-1/4 w-64 h-64 bg-navy-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="relative max-w-7xl mx-auto px-6 w-full">
        <div class="grid lg:grid-cols-[1.2fr_0.8fr] gap-20">
          <!-- Teks kiri -->
          <div>
            <div class="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <div class="w-2 h-2 bg-gold-400 rounded-full animate-pulse"></div>
              <span class="text-gold-400 text-xs font-semibold tracking-wider uppercase">Perpustakaan Digital</span>
            </div>

            <h1 class="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Temukan Buku<br/>
              <span class="text-gold-gradient">Favoritmu</span><br/>
              di E-Library
            </h1>

            <p class="text-navy-300 text-base leading-relaxed mb-10 max-w-md">
              Akses koleksi buku digital berkualitas kapan saja dan di mana saja. Sistem manajemen perpustakaan modern yang elegan.
            </p>

            <div class="flex flex-wrap gap-4">
              <a href="#koleksi"
                class="bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold px-7 py-3.5 rounded-full shadow-gold hover:shadow-xl transition flex items-center gap-2">
                <span>Jelajahi Koleksi</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
              <router-link to="/login"
                class="glass text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition">
                Login Admin
              </router-link>
            </div>

            <!-- Stats -->
            <div class="flex gap-8 mt-12">
              <div v-for="s in statsDisplay" :key="s.label">
                <p class="text-2xl font-bold text-white">{{ s.value }}+</p>
                <p class="text-navy-400 text-xs mt-0.5">{{ s.label }}</p>
              </div>
            </div>
          </div>

          <!-- Cards kanan -->
          <div class="hidden md:block relative">
            <div class="relative">
              <!-- Featured book cards float -->
              <div v-if="featuredBuku.length > 0" class="grid grid-cols-2 gap-4">
                <div v-for="(b, idx) in featuredBuku" :key="b.id"
                  :class="idx === 0 ? 'mt-0' : idx === 1 ? 'mt-8' : idx === 2 ? 'mt-4' : 'mt-12'"
                  class="book-card glass rounded-2xl overflow-hidden shadow-glass">
                  <div class="aspect-[3/4] bg-navy-800 overflow-hidden">
                    <img v-if="b.cover" :src="b.cover" :alt="b.judul"
                      class="w-full h-full object-cover" @error="e => e.target.style.display='none'" />
                    <div v-else class="w-full h-full flex items-center justify-center text-4xl bg-gradient-to-br from-navy-700 to-navy-800">📖</div>
                  </div>
                  <div class="p-3">
                    <p class="text-white text-xs font-semibold line-clamp-2">{{ b.judul }}</p>
                    <div class="flex items-center gap-1 mt-1">
                      <svg class="w-3 h-3 fill-gold-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      <span class="text-gold-400 text-xs font-bold">{{ b.rating || '4.5' }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Placeholder jika belum ada data -->
              <div v-else class="flex items-center justify-center h-64 text-navy-600 text-6xl"></div>
              <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="absolute -bottom-10 -right-10 w-24 h-24 opacity-20 transform rotate-12"/>

              <!-- Gold accent -->
              <div class="absolute -top-4 -right-4 w-24 h-24 bg-gold-400/10 rounded-full blur-xl"></div>
              <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-navy-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== FILTER KATEGORI ===== -->
    <section id="koleksi" class="bg-navy-900">
      <div class="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div class="flex items-end justify-between mb-8">
          <div>
            <p class="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">Koleksi</p>
            <h2 class="font-display text-3xl font-bold text-white">Buku Pilihan</h2>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="kat in ['Semua', ...kategoriList.map(k => k.nama_kategori)]"
              :key="kat"
              @click="filterKat = kat"
              :class="filterKat === kat
                ? 'bg-gold-500 text-navy-950 font-bold shadow-gold'
                : 'glass text-navy-300 hover:text-gold-400'"
              class="px-4 py-1.5 rounded-full text-xs font-semibold transition">
              {{ kat }}
            </button>
          </div>
        </div>

        <!-- Grid buku -->
        <div v-if="loadingBuku" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 pb-16">
          <div v-for="n in 6" :key="n" class="rounded-2xl overflow-hidden">
            <div class="aspect-[3/4] shimmer rounded-xl"></div>
            <div class="mt-2 h-3 shimmer rounded w-3/4"></div>
            <div class="mt-1 h-2.5 shimmer rounded w-1/2"></div>
          </div>
        </div>

        <div v-else-if="filteredBuku.length === 0" class="text-center py-16 text-navy-500">
          <div class="text-5xl mb-3">📭</div>
          <p class="text-sm">Tidak ada buku ditemukan</p>
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 pb-16">
          <div v-for="b in filteredBuku" :key="b.id"
            class="book-card group cursor-default">
            <!-- Cover -->
            <div class="relative rounded-2xl overflow-hidden aspect-[3/4] bg-navy-800 shadow-glass">
              <img v-if="b.cover" :src="b.cover" :alt="b.judul"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                @error="e => e.target.style.display='none'" />
              <div v-else
                class="w-full h-full flex items-center justify-center text-4xl bg-gradient-to-br from-navy-700 to-navy-800">📖</div>

              <!-- Hover overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3">
                <span :class="b.status_peminjaman === 'tersedia' ? 'bg-emerald-500' : 'bg-amber-500'"
                  class="self-start text-white text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                  {{ b.status_peminjaman === 'tersedia' ? 'Tersedia' : 'Dipinjam' }}
                </span>
              </div>

              <!-- Rating badge -->
              <div class="absolute top-2 right-2 glass rounded-full px-2 py-1 flex items-center gap-1">
                <svg class="w-2.5 h-2.5 fill-gold-400" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span class="text-gold-400 text-xs font-bold">{{ b.rating || '4.5' }}</span>
              </div>
            </div>

            <!-- Info -->
            <div class="mt-3 px-1">
              <h3 class="text-white text-sm font-semibold line-clamp-2 leading-snug">{{ b.judul }}</h3>
              <p class="text-navy-400 text-xs mt-0.5">{{ b.nama_penulis || '-' }}</p>
              <span class="inline-block mt-1.5 bg-navy-700/60 text-navy-300 text-xs px-2 py-0.5 rounded-full">
                {{ b.nama_kategori || '-' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== FOOTER ===== -->
    <footer class="bg-navy-950 border-t border-navy-800">
      <div class="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center gap-2 mb-4">
            
            <img src="https://i.pinimg.com/736x/37/76/51/37765181ffe44a19292554bc822ed108.jpg" alt="Logo" class="w-8 h-8"/>
            <span class="font-display font-bold text-white">E-Library</span>
          </div>
          <p class="text-navy-500 text-sm leading-relaxed">Membaca adalah jendela dunia. Sistem informasi perpustakaan digital modern.</p>
        </div>
        <div>
          <h4 class="text-white text-sm font-bold mb-4 uppercase tracking-wider">Navigasi</h4>
          <ul class="space-y-2">
            <li v-for="m in menus" :key="m.href">
              <a :href="m.href" class="text-navy-500 text-sm hover:text-gold-400 transition">{{ m.label }}</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="text-white text-sm font-bold mb-4 uppercase tracking-wider">Kontak</h4>
          <ul class="space-y-2 text-navy-500 text-sm">
            <li class="flex items-center gap-2">
              <span class="text-gold-500">✉</span> email@elibrary.com
            </li>
            <li class="flex items-center gap-2">
              <span class="text-gold-500">☎</span> +62 812-3456-7890
            </li>
          </ul>
          <div class="flex gap-2 mt-4">
            <a href="#" v-for="s in ['ig','fb','tw']" :key="s"
              class="w-8 h-8 glass rounded-full flex items-center justify-center text-navy-400 hover:text-gold-400 hover:border-gold-500/30 transition text-xs font-bold uppercase">
              {{ s }}
            </a>
          </div>
        </div>
      </div>
      <div class="border-t border-navy-900 px-6 py-4 text-center text-navy-600 text-xs">
        &copy; 2026 E-Library. All rights reserved.
      </div>
    </footer>

  </div>
  `,
  data() {
    return {
      loadingBuku: true,
      bukuList: [],
      kategoriList: [],
      filterKat: 'Semua',
      search: '',
      stats: { buku: 0, kategori: 0, anggota: 0 },
      menus: [
        { label: 'Beranda', href: '#' },
        { label: 'Koleksi', href: '#koleksi' },
        { label: 'Kategori', href: '#koleksi' },
        { label: 'Tentang', href: '#footer' },
      ],
    };
  },
  computed: {
    featuredBuku() {
      return this.bukuList.filter(b=>b.cover).slice(0,4)
},
    filteredBuku() {
      let list = this.bukuList;
      if (this.filterKat !== 'Semua') {
        list = list.filter(b => b.nama_kategori === this.filterKat);
      }
      if (this.search.trim()) {
        const q = this.search.toLowerCase();
        list = list.filter(b =>
          b.judul.toLowerCase().includes(q) ||
          (b.nama_penulis && b.nama_penulis.toLowerCase().includes(q))
        );
      }
      return list;
    },
    statsDisplay() {
      return [
        { label: 'Koleksi Buku', value: this.stats.buku },
        { label: 'Kategori', value: this.stats.kategori },
        { label: 'Anggota', value: this.stats.anggota },
      ];
    },
  },
  async mounted() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      this.loadingBuku = true;
      try {
        const [bukuRes, katRes, angRes] = await Promise.all([
          api.get('/buku'), api.get('/kategori'), api.get('/anggota'),
        ]);
        this.bukuList = bukuRes.data;
        this.kategoriList = katRes.data;
        this.stats.buku = bukuRes.data.length;
        this.stats.kategori = katRes.data.length;
        this.stats.anggota = angRes.data.length;
      } catch (err) {
        console.error('Error loading:', err);
      } finally {
        this.loadingBuku = false;
      }
    },
  },
};