// js/views/Buku.js
import api from '../axios.js';

export default {
  name: 'Buku',
  template: /*html*/`
  <div>
    <!-- Header -->
    <div class="flex justify-between items-start mb-8">
      <div>
        <h1 class="text-2xl font-extrabold text-yellow-800">Data Buku</h1>
        <p class="text-sm text-yellow-400 mt-1">Kelola koleksi buku perpustakaan</p>
      </div>
      <button @click="openModal()"
        class="flex items-center gap-2 bg-purple-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-purple-700 transition shadow-sm text-sm">
        + Tambah Buku
      </button>
    </div>

    <!-- Search -->
    <div class="mb-5 flex items-center gap-3">
      <div class="flex items-center bg-white border border-gray-200 rounded-xl px-4 py-2.5 gap-2 flex-1 max-w-sm shadow-sm">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input v-model="search" type="text" placeholder="Cari judul buku..."
          class="text-sm outline-none w-full text-gray-700 placeholder-gray-400 bg-transparent" />
      </div>
      <span class="text-sm text-gray-400">{{ filteredItems.length }} buku</span>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-20">
      <div class="text-center">
        <div class="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-3"></div>
        <p class="text-gray-400 text-sm">Memuat data...</p>
      </div>
    </div>

    <!-- Tabel -->
    <div v-else class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/50">
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-12">#</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Judul</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Kategori</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Penulis</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Stok</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-if="filteredItems.length === 0">
            <td colspan="7" class="px-5 py-16 text-center">
              <div class="text-gray-300 text-5xl mb-3">📭</div>
              <p class="text-gray-400 text-sm">Belum ada data buku</p>
            </td>
          </tr>
          <tr v-for="(item, i) in filteredItems" :key="item.id"
            class="hover:bg-purple-50/30 transition group">
            <td class="px-5 py-4 text-gray-400 text-xs font-medium">{{ i + 1 }}</td>
            <td class="px-5 py-4">
              <div class="flex items-center gap-3">
                <!-- Cover thumbnail -->
                <div class="w-10 h-14 rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-indigo-100 flex-shrink-0 shadow-sm">
                  <img v-if="item.cover" :src="item.cover" :alt="item.judul"
                    class="w-full h-full object-cover"
                    @error="e => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex'; }" />
                  <div class="w-full h-full hidden items-center justify-center text-purple-400 text-xl">📖</div>
                </div>
                <div>
                  <p class="font-semibold text-gray-800 leading-snug">{{ item.judul }}</p>
                  <div class="flex items-center gap-1 mt-0.5">
                    <svg class="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span class="text-xs text-gray-400">{{ item.rating || '4.5' }}</span>
                  </div>
                </div>
              </div>
            </td>
            <td class="px-5 py-4">
              <span class="bg-purple-50 text-purple-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-purple-100">
                {{ item.nama_kategori || '-' }}
              </span>
            </td>
            <td class="px-5 py-4 text-gray-500 text-sm">{{ item.nama_penulis || '-' }}</td>
            <td class="px-5 py-4">
              <span class="font-semibold text-gray-800">{{ item.stok }}</span>
            </td>
            <td class="px-5 py-4">
              <span :class="item.status_peminjaman === 'tersedia'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'"
                class="text-xs font-semibold px-3 py-1 rounded-full border">
                {{ item.status_peminjaman === 'tersedia' ? 'Tersedia' : 'Dipinjam' }}
              </span>
            </td>
            <td class="px-5 py-4">
              <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                <button @click="openModal(item)"
                  class="bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition text-xs font-semibold">
                  Edit
                </button>
                <button @click="hapus(item.id)"
                  class="bg-red-50 text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition text-xs font-semibold">
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ===== MODAL TAMBAH/EDIT ===== -->
    <div v-if="showModal"
      class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      @click.self="closeModal">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">

        <!-- Modal header -->
        <div class="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h3 class="text-lg font-bold text-gray-800">
            {{ form.id ? '✏️ Edit Buku' : '➕ Tambah Buku Baru' }}
          </h3>
          <button @click="closeModal"
            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition text-lg leading-none">
            &times;
          </button>
        </div>

        <!-- Modal body -->
        <div class="px-6 py-5 space-y-5">

          <!-- Upload Cover -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Cover Buku</label>
            <div class="flex items-start gap-4">
              <!-- Preview cover -->
              <div class="w-24 h-32 rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 to-indigo-100 flex-shrink-0 border-2 border-dashed border-purple-200 flex items-center justify-center">
                <img v-if="coverPreview" :src="coverPreview" alt="Preview"
                  class="w-full h-full object-cover" />
                <div v-else class="text-center text-purple-300">
                  <div class="text-3xl mb-1">📖</div>
                  <p class="text-xs">Cover</p>
                </div>
              </div>

              <!-- Upload button area -->
              <div class="flex-1">
                <div
                  class="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-purple-400 hover:bg-purple-50/30 transition cursor-pointer"
                  @click="triggerFileInput"
                  @dragover.prevent="dragOver = true"
                  @dragleave="dragOver = false"
                  @drop.prevent="onDrop"
                  :class="dragOver ? 'border-purple-500 bg-purple-50' : ''"
                >
                  <input
                    ref="fileInput"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    class="hidden"
                    @change="onFileChange"
                  />
                  <div v-if="!uploadLoading">
                    <svg class="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <p class="text-sm text-gray-500 font-medium">Klik atau drag & drop gambar</p>
                    <p class="text-xs text-gray-400 mt-1">JPG, PNG, WEBP · Maks 2MB</p>
                  </div>
                  <div v-else class="py-2">
                    <div class="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-2"></div>
                    <p class="text-sm text-purple-600 font-medium">Mengupload...</p>
                  </div>
                </div>
                <p v-if="uploadError" class="text-red-500 text-xs mt-1">{{ uploadError }}</p>
                <p v-if="form.cover && !uploadLoading" class="text-green-600 text-xs mt-1 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  Gambar berhasil diupload
                </p>
              </div>
            </div>
          </div>

          <!-- Judul -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">
              Judul Buku <span class="text-red-500">*</span>
            </label>
            <input v-model="form.judul" type="text" placeholder="Masukkan judul buku"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-white transition" />
          </div>

          <!-- Kategori & Penulis -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Kategori</label>
              <select v-model="form.kategori_id"
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-white transition">
                <option value="">-- Pilih --</option>
                <option v-for="k in kategoriList" :key="k.id" :value="k.id">{{ k.nama_kategori }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Penulis</label>
              <select v-model="form.penulis_id"
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-white transition">
                <option value="">-- Pilih --</option>
                <option v-for="p in penulisList" :key="p.id" :value="p.id">{{ p.nama_penulis }}</option>
              </select>
            </div>
          </div>

          <!-- Stok & Rating -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Stok</label>
              <input v-model.number="form.stok" type="number" min="0" placeholder="0"
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-white transition" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Rating (0-5)</label>
              <input v-model.number="form.rating" type="number" min="0" max="5" step="0.1" placeholder="4.5"
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:bg-white transition" />
            </div>
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Status Peminjaman</label>
            <div class="flex gap-3">
              <label class="flex items-center gap-2 cursor-pointer flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 hover:border-purple-300 transition"
                :class="form.status_peminjaman === 'tersedia' ? 'border-purple-500 bg-purple-50' : ''">
                <input type="radio" v-model="form.status_peminjaman" value="tersedia" class="accent-purple-600" />
                <span class="text-sm text-gray-700">✅ Tersedia</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 hover:border-amber-300 transition"
                :class="form.status_peminjaman === 'dipinjam' ? 'border-amber-500 bg-amber-50' : ''">
                <input type="radio" v-model="form.status_peminjaman" value="dipinjam" class="accent-amber-500" />
                <span class="text-sm text-gray-700">📤 Dipinjam</span>
              </label>
            </div>
          </div>

          <!-- Error -->
          <div v-if="error" class="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
            </svg>
            {{ error }}
          </div>
        </div>

        <!-- Modal footer -->
        <div class="flex justify-end gap-3 px-6 py-5 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <button @click="closeModal"
            class="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition text-sm font-semibold">
            Batal
          </button>
          <button @click="simpan" :disabled="saving || uploadLoading"
            class="px-6 py-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition text-sm font-semibold disabled:opacity-60 flex items-center gap-2">
            <svg v-if="saving" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            {{ saving ? 'Menyimpan...' : 'Simpan Buku' }}
          </button>
        </div>
      </div>
    </div>
  </div>
  `,
  data() {
    return {
      items: [],
      kategoriList: [],
      penulisList: [],
      loading: true,
      saving: false,
      showModal: false,
      error: '',
      search: '',
      // Upload
      coverPreview: null,
      uploadLoading: false,
      uploadError: '',
      dragOver: false,
      form: {
        id: null,
        judul: '',
        kategori_id: '',
        penulis_id: '',
        stok: 0,
        status_peminjaman: 'tersedia',
        cover: '',
        rating: 4.5,
      },
    };
  },
  computed: {
    filteredItems() {
      if (!this.search.trim()) return this.items;
      const q = this.search.toLowerCase();
      return this.items.filter(i =>
        i.judul.toLowerCase().includes(q) ||
        (i.nama_penulis && i.nama_penulis.toLowerCase().includes(q)) ||
        (i.nama_kategori && i.nama_kategori.toLowerCase().includes(q))
      );
    },
  },
  async mounted() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      this.loading = true;
      try {
        const [bukuRes, katRes, penRes] = await Promise.all([
          api.get('/buku'), api.get('/kategori'), api.get('/penulis'),
        ]);
        this.items = bukuRes.data;
        this.kategoriList = katRes.data;
        this.penulisList = penRes.data;
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },
    openModal(item = null) {
      this.error = '';
      this.uploadError = '';
      this.coverPreview = null;
      this.form = item
        ? {
            id: item.id,
            judul: item.judul,
            kategori_id: item.kategori_id || '',
            penulis_id: item.penulis_id || '',
            stok: item.stok,
            status_peminjaman: item.status_peminjaman,
            cover: item.cover || '',
            rating: item.rating || 4.5,
          }
        : { id: null, judul: '', kategori_id: '', penulis_id: '', stok: 0, status_peminjaman: 'tersedia', cover: '', rating: 4.5 };
      // Set preview dari cover yang ada
      if (item && item.cover) {
        this.coverPreview = item.cover;
      }
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.coverPreview = null;
      this.uploadError = '';
    },
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    onDrop(e) {
      this.dragOver = false;
      const file = e.dataTransfer.files[0];
      if (file) this.handleFileUpload(file);
    },
    onFileChange(e) {
      const file = e.target.files[0];
      if (file) this.handleFileUpload(file);
    },
    async handleFileUpload(file) {
      this.uploadError = '';

      // Validasi client-side
      const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowed.includes(file.type)) {
        this.uploadError = 'Format tidak didukung. Gunakan JPG, PNG, GIF, atau WEBP.';
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.uploadError = 'Ukuran file maksimal 2MB.';
        return;
      }

      // Preview lokal dulu (tidak perlu tunggu upload selesai)
      const reader = new FileReader();
      reader.onload = (e) => { this.coverPreview = e.target.result; };
      reader.readAsDataURL(file);

      // Upload ke server
      this.uploadLoading = true;
      try {
        const formData = new FormData();
        formData.append('cover', file);

        const res = await api.post('/upload/cover', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        this.form.cover = res.data.url;
      } catch (err) {
        this.uploadError = err.response?.data?.message || 'Gagal mengupload gambar.';
        this.coverPreview = this.form.cover || null;
      } finally {
        this.uploadLoading = false;
      }
    },
    async simpan() {
      this.error = '';
      if (!this.form.judul.trim()) { this.error = 'Judul buku wajib diisi'; return; }
      this.saving = true;
      try {
        const payload = {
          judul: this.form.judul,
          kategori_id: this.form.kategori_id || null,
          penulis_id: this.form.penulis_id || null,
          stok: this.form.stok,
          status_peminjaman: this.form.status_peminjaman,
          cover: this.form.cover || null,
          rating: this.form.rating,
        };
        if (this.form.id) {
          await api.put(`/buku/${this.form.id}`, payload);
        } else {
          await api.post('/buku', payload);
        }
        this.showModal = false;
        await this.loadData();
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal menyimpan data';
      } finally {
        this.saving = false;
      }
    },
    async hapus(id) {
      if (!confirm('Yakin ingin menghapus buku ini?')) return;
      try { await api.delete(`/buku/${id}`); await this.loadData(); }
      catch { alert('Gagal menghapus data'); }
    },
  },
};