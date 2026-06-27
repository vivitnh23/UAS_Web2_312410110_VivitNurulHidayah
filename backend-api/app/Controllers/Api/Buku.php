<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use App\Models\BukuModel;

class Buku extends ResourceController
{
    protected $modelName = BukuModel::class;
    protected $format    = 'json';

    /**
     * GET /api/buku
     * Mengembalikan data buku beserta nama kategori & penulis (join)
     */
    public function index()
    {
        return $this->respond($this->model->getAllWithRelasi());
    }

    /**
     * GET /api/buku/{id}
     */
    public function show($id = null)
    {
        $data = $this->model->getOneWithRelasi($id);

        if ($data === null) {
            return $this->failNotFound('Buku tidak ditemukan');
        }

        return $this->respond($data);
    }

    /**
     * POST /api/buku
     */
    public function create()
    {
        $data = $this->request->getJSON(true);

        if (! $this->model->save($data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        $data['id'] = $this->model->getInsertID();

        return $this->respondCreated($data, 'Buku berhasil ditambahkan');
    }

    /**
     * PUT /api/buku/{id}
     */
    public function update($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Buku tidak ditemukan');
        }

        $data = $this->request->getJSON(true);

        if (! $this->model->update($id, $data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respond($this->model->find($id), 200, 'Buku berhasil diupdate');
    }

    /**
     * DELETE /api/buku/{id}
     */
    public function delete($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Buku tidak ditemukan');
        }

        $this->model->delete($id);

        return $this->respondDeleted(['id' => $id], 'Buku berhasil dihapus');
    }
}