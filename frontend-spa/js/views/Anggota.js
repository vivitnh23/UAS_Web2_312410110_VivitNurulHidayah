// js/views/Anggota.js
import api from '../axios.js';

export default {
  name: 'Anggota',
  template: /*html*/`
  <div>
    <div class="flex justify-between items-start mb-8">
      <div>
        <h1 class="text-2xl font-extrabold text-yellow-800">Data Anggota</h1>
        <p class="text-sm text-yellow-400 mt-1">Kelola data anggota perpustakaan</p>
      </div>
      <button @click="openModal()"
        class="flex items-center gap-2 bg-purple-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-purple-700 transition shadow-sm text-sm">
        + Tambah Anggota
      </button>
    </div>

    <div v-if="loading" class="text-gray-400 text-sm py-12 text-center">Memuat data...</div>

    <div v-else class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100">
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-12">#</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Email</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">No. HP</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="items.length === 0"><td colspan="5" class="px-5 py-10 text-center text-gray-400">Belum ada data</td></tr>
          <tr v-for="(item, i) in items" :key="item.id" class="border-b border-gray-50 hover:bg-purple-50/30 transition">
            <td class="px-5 py-4 text-gray-400 text-xs">{{ i + 1 }}</td>
            <td class="px-5 py-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                  {{ item.nama.charAt(0).toUpperCase() }}
                </div>
                <span class="font-semibold text-gray-800">{{ item.nama }}</span>
              </div>
            </td>
            <td class="px-5 py-4 text-gray-500">{{ item.email }}</td>
            <td class="px-5 py-4 text-gray-500">{{ item.no_hp || '-' }}</td>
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
          <h3 class="text-lg font-bold text-gray-800">{{ form.id ? '✏️ Edit Anggota' : '➕ Tambah Anggota' }}</h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
        </div>
        <div class="space-y-3">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama <span class="text-red-500">*</span></label>
            <input v-model="form.nama" type="text" placeholder="Nama anggota"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email <span class="text-red-500">*</span></label>
            <input v-model="form.email" type="email" placeholder="email@example.com"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">No. HP</label>
            <input v-model="form.no_hp" type="text" placeholder="08xxxxxxxxxx"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
          </div>
        </div>
        <p v-if="error" class="text-red-500 text-sm bg-red-50 px-4 py-2.5 rounded-xl mt-4">{{ error }}</p>
        <div class="flex justify-end gap-3 mt-6">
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
    return { items: [], loading: true, saving: false, showModal: false, error: '', form: { id: null, nama: '', email: '', no_hp: '' } };
  },
  async mounted() { await this.loadData(); },
  methods: {
    async loadData() {
      this.loading = true;
      try { const res = await api.get('/anggota'); this.items = res.data; }
      catch (err) { console.error(err); } finally { this.loading = false; }
    },
    openModal(item = null) {
      this.error = '';
      this.form = item ? { id: item.id, nama: item.nama, email: item.email, no_hp: item.no_hp || '' } : { id: null, nama: '', email: '', no_hp: '' };
      this.showModal = true;
    },
    closeModal() { this.showModal = false; },
    async simpan() {
      this.error = '';
      if (!this.form.nama.trim() || !this.form.email.trim()) { this.error = 'Nama dan email wajib diisi'; return; }
      this.saving = true;
      try {
        const payload = { nama: this.form.nama, email: this.form.email, no_hp: this.form.no_hp };
        if (this.form.id) { await api.put(`/anggota/${this.form.id}`, payload); }
        else { await api.post('/anggota', payload); }
        this.showModal = false; await this.loadData();
      } catch (err) { this.error = err.response?.data?.message || 'Gagal menyimpan'; }
      finally { this.saving = false; }
    },
    async hapus(id) {
      if (!confirm('Hapus anggota ini?')) return;
      try { await api.delete(`/anggota/${id}`); await this.loadData(); }
      catch { alert('Gagal menghapus'); }
    },
  },
};
