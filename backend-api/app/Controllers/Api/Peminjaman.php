<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use App\Models\PeminjamanModel;
use App\Models\BukuModel;

class Peminjaman extends ResourceController
{
    protected $modelName = PeminjamanModel::class;
    protected $format    = 'json';

    /**
     * GET /api/peminjaman
     * Mengembalikan data peminjaman beserta judul buku & nama anggota
     */
    public function index()
    {
        return $this->respond($this->model->getAllWithRelasi());
    }

    public function show($id = null)
    {
        $data = $this->model->find($id);

        if ($data === null) {
            return $this->failNotFound('Data peminjaman tidak ditemukan');
        }

        return $this->respond($data);
    }

    /**
     * POST /api/peminjaman
     * Saat dipinjam, otomatis update status buku jadi 'dipinjam'
     */
    public function create()
    {
        $data = $this->request->getJSON(true);

        if (! $this->model->save($data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        $data['id'] = $this->model->getInsertID();

        // Update status buku menjadi dipinjam
        if (! empty($data['buku_id'])) {
            $bukuModel = new BukuModel();
            $bukuModel->update($data['buku_id'], ['status_peminjaman' => 'dipinjam']);
        }

        return $this->respondCreated($data, 'Peminjaman berhasil ditambahkan');
    }

    /**
     * PUT /api/peminjaman/{id}
     * Jika status diubah jadi 'dikembalikan', update juga status buku jadi 'tersedia'
     */
    public function update($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Data peminjaman tidak ditemukan');
        }

        $data = $this->request->getJSON(true);

        if (! $this->model->update($id, $data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        if (isset($data['status']) && $data['status'] === 'dikembalikan') {
            $bukuModel = new BukuModel();
            $bukuModel->update($existing['buku_id'], ['status_peminjaman' => 'tersedia']);
        }

        return $this->respond($this->model->find($id), 200, 'Peminjaman berhasil diupdate');
    }

    public function delete($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Data peminjaman tidak ditemukan');
        }

        $this->model->delete($id);

        return $this->respondDeleted(['id' => $id], 'Peminjaman berhasil dihapus');
    }
}