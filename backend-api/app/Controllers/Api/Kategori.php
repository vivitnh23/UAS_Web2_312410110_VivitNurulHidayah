<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use App\Models\KategoriModel;

class Kategori extends ResourceController
{
    protected $modelName = KategoriModel::class;
    protected $format    = 'json';

    /**
     * GET /api/kategori
     */
    public function index()
    {
        return $this->respond($this->model->findAll());
    }

    /**
     * GET /api/kategori/{id}
     */
    public function show($id = null)
    {
        $data = $this->model->find($id);

        if ($data === null) {
            return $this->failNotFound('Kategori tidak ditemukan');
        }

        return $this->respond($data);
    }

    /**
     * POST /api/kategori
     */
    public function create()
    {
        $data = $this->request->getJSON(true);

        if (! $this->model->save($data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        $data['id'] = $this->model->getInsertID();

        return $this->respondCreated($data, 'Kategori berhasil ditambahkan');
    }

    /**
     * PUT /api/kategori/{id}
     */
    public function update($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Kategori tidak ditemukan');
        }

        $data = $this->request->getJSON(true);

        if (! $this->model->update($id, $data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respond($this->model->find($id), 200, 'Kategori berhasil diupdate');
    }

    /**
     * DELETE /api/kategori/{id}
     */
    public function delete($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Kategori tidak ditemukan');
        }

        $this->model->delete($id);

        return $this->respondDeleted(['id' => $id], 'Kategori berhasil dihapus');
    }
}