// js/views/Peminjaman.js
import api from '../axios.js';

export default {
  name: 'Peminjaman',
  template: /*html*/`
  <div>
    <div class="flex justify-between items-start mb-8">
      <div>
        <h1 class="text-2xl font-extrabold text-yellow-800">Data Peminjaman</h1>
        <p class="text-sm text-yellow-400 mt-1">Kelola transaksi peminjaman buku</p>
      </div>
      <button @click="openModal()"
        class="flex items-center gap-2 bg-purple-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-purple-700 transition shadow-sm text-sm">
        + Tambah Peminjaman
      </button>
    </div>

    <div v-if="loading" class="text-gray-400 text-sm py-12 text-center">Memuat data...</div>

    <div v-else class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100">
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-12">#</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Buku</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Anggota</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Tgl Pinjam</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Tgl Kembali</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
            <th class="px-5 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="items.length === 0"><td colspan="7" class="px-5 py-10 text-center text-gray-400">Belum ada data peminjaman</td></tr>
          <tr v-for="(item, i) in items" :key="item.id" class="border-b border-gray-50 hover:bg-purple-50/30 transition">
            <td class="px-5 py-4 text-gray-400 text-xs">{{ i + 1 }}</td>
            <td class="px-5 py-4 font-semibold text-gray-800">{{ item.judul || '-' }}</td>
            <td class="px-5 py-4 text-gray-500">{{ item.nama_anggota || '-' }}</td>
            <td class="px-5 py-4 text-gray-500">{{ item.tgl_pinjam }}</td>
            <td class="px-5 py-4 text-gray-500">{{ item.tgl_kembali || '-' }}</td>
            <td class="px-5 py-4">
              <span
                :class="item.status === 'dipinjam' ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-green-50 text-green-600 border border-green-200'"
                class="text-xs font-semibold px-3 py-1 rounded-full"
              >
                {{ item.status === 'dipinjam' ? 'Dipinjam' : 'Dikembalikan' }}
              </span>
            </td>
            <td class="px-5 py-4">
              <div class="flex gap-2">
                <button v-if="item.status === 'dipinjam'" @click="kembalikan(item)"
                  class="bg-green-50 text-green-600 border border-green-200 px-3 py-1.5 rounded-lg hover:bg-green-100 transition text-xs font-semibold">
                  Kembalikan
                </button>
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
          <h3 class="text-lg font-bold text-gray-800">➕ Tambah Peminjaman</h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
        </div>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Buku <span class="text-red-500">*</span></label>
            <select v-model="form.buku_id"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
              <option value="">-- Pilih Buku --</option>
              <option v-for="b in bukuTersedia" :key="b.id" :value="b.id">{{ b.judul }} (stok: {{ b.stok }})</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Anggota <span class="text-red-500">*</span></label>
            <select v-model="form.anggota_id"
              class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
              <option value="">-- Pilih Anggota --</option>
              <option v-for="a in anggotaList" :key="a.id" :value="a.id">{{ a.nama }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Tanggal Pinjam <span class="text-red-500">*</span></label>
            <input v-model="form.tgl_pinjam" type="date"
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
    return { items: [], bukuList: [], anggotaList: [], loading: true, saving: false, showModal: false, error: '', form: { buku_id: '', anggota_id: '', tgl_pinjam: '' } };
  },
  computed: {
    bukuTersedia() { return this.bukuList.filter(b => b.status_peminjaman === 'tersedia'); },
  },
  async mounted() { await this.loadData(); },
  methods: {
    async loadData() {
      this.loading = true;
      try {
        const [pRes, bRes, aRes] = await Promise.all([api.get('/peminjaman'), api.get('/buku'), api.get('/anggota')]);
        this.items = pRes.data; this.bukuList = bRes.data; this.anggotaList = aRes.data;
      } catch (err) { console.error(err); } finally { this.loading = false; }
    },
    openModal() {
      this.error = '';
      this.form = { buku_id: '', anggota_id: '', tgl_pinjam: new Date().toISOString().slice(0, 10) };
      this.showModal = true;
    },
    closeModal() { this.showModal = false; },
    async simpan() {
      this.error = '';
      if (!this.form.buku_id || !this.form.anggota_id || !this.form.tgl_pinjam) { this.error = 'Semua field wajib diisi'; return; }
      this.saving = true;
      try {
        await api.post('/peminjaman', { buku_id: this.form.buku_id, anggota_id: this.form.anggota_id, tgl_pinjam: this.form.tgl_pinjam, status: 'dipinjam' });
        this.showModal = false; await this.loadData();
      } catch (err) { this.error = err.response?.data?.message || 'Gagal menyimpan'; }
      finally { this.saving = false; }
    },
    async kembalikan(item) {
      if (!confirm(`Kembalikan buku "${item.judul}"?`)) return;
      try {
        await api.put(`/peminjaman/${item.id}`, { status: 'dikembalikan', tgl_kembali: new Date().toISOString().slice(0, 10) });
        await this.loadData();
      } catch { alert('Gagal memperbarui'); }
    },
    async hapus(id) {
      if (!confirm('Hapus data peminjaman ini?')) return;
      try { await api.delete(`/peminjaman/${id}`); await this.loadData(); }
      catch { alert('Gagal menghapus'); }
    },
  },
};
