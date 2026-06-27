// js/views/Penulis.js
import api from '../axios.js';

export default {
  name: 'Penulis',
  template: /*html*/`
  <div>
    <div class="flex justify-between items-start mb-8">
      <div>
        <h1 class="text-2xl font-extrabold text-yellow-800">Data Penulis / Penerbit</h1>
        <p class="text-sm text-yellow-400 mt-1">Kelola data penulis dan penerbit buku</p>
      </div>
      <button @click="openModal()"
        class="flex items-center gap-2 bg-purple-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-purple-700 transition shadow-sm text-sm">
        + Tambah Penulis
      </button>
    </div>

    <div v-if="loading" class="text-gray-400 text-sm py-12 text-center">Memuat data...</div>

    <div v-else class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100">
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-12">#</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama Penulis</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Penerbit</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="items.length === 0"><td colspan="4" class="px-5 py-10 text-center text-gray-400">Belum ada data</td></tr>
          <tr v-for="(item, i) in items" :key="item.id" class="border-b border-gray-50 hover:bg-purple-50/30 transition">
            <td class="px-5 py-4 text-gray-400 text-xs">{{ i + 1 }}</td>
            <td class="px-5 py-4 font-semibold text-gray-800">{{ item.nama_penulis }}</td>
            <td class="px-5 py-4 text-gray-500">{{ item.penerbit || '-' }}</td>
            <td class="px-5 py-4">
              <div class="flex gap-2">
                <button @click="openModal(item)" class="bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition text-xs font-semibold">Edit</button>
                <button @click="hapus(item.id)" class="bg-red-50 text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition text-xs font-semibold">Hapus</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-lg font-bold text-gray-800">{{ form.id ? '✏️ Edit Penulis' : '➕ Tambah Penulis' }}</h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
        </div>
        <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Penulis <span class="text-red-500">*</span></label>
        <input v-model="form.nama_penulis" type="text" placeholder="Contoh: Tere Liye"
          class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition mb-3" />
        <label class="block text-sm font-semibold text-gray-700 mb-1.5">Penerbit</label>
        <input v-model="form.penerbit" type="text" placeholder="Contoh: Gramedia"
          class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition mb-4" />
        <p v-if="error" class="text-red-500 text-sm bg-red-50 px-4 py-2.5 rounded-xl mb-4">{{ error }}</p>
        <div class="flex justify-end gap-3">
          <button @click="closeModal" class="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition text-sm font-semibold">Batal</button>
          <button @click="simpan" :disabled="saving" class="px-6 py-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition text-sm font-semibold disabled:opacity-60">
            {{ saving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </div>
    </div>
  </div>
  `,
  data() {
    return { items: [], loading: true, saving: false, showModal: false, error: '', form: { id: null, nama_penulis: '', penerbit: '' } };
  },
  async mounted() { await this.loadData(); },
  methods: {
    async loadData() {
      this.loading = true;
      try { const res = await api.get('/penulis'); this.items = res.data; }
      catch (err) { console.error(err); } finally { this.loading = false; }
    },
    openModal(item = null) {
      this.error = '';
      this.form = item ? { id: item.id, nama_penulis: item.nama_penulis, penerbit: item.penerbit || '' } : { id: null, nama_penulis: '', penerbit: '' };
      this.showModal = true;
    },
    closeModal() { this.showModal = false; },
    async simpan() {
      this.error = '';
      if (!this.form.nama_penulis.trim()) { this.error = 'Nama penulis wajib diisi'; return; }
      this.saving = true;
      try {
        const payload = { nama_penulis: this.form.nama_penulis, penerbit: this.form.penerbit };
        if (this.form.id) { await api.put(`/penulis/${this.form.id}`, payload); }
        else { await api.post('/penulis', payload); }
        this.showModal = false; await this.loadData();
      } catch (err) { this.error = err.response?.data?.message || 'Gagal menyimpan'; }
      finally { this.saving = false; }
    },
    async hapus(id) {
      if (!confirm('Hapus penulis ini?')) return;
      try { await api.delete(`/penulis/${id}`); await this.loadData(); }
      catch { alert('Gagal menghapus'); }
    },
  },
};
