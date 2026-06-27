<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use App\Models\AnggotaModel;

class Anggota extends ResourceController
{
    protected $modelName = AnggotaModel::class;
    protected $format    = 'json';

    public function index()
    {
        return $this->respond($this->model->findAll());
    }

    public function show($id = null)
    {
        $data = $this->model->find($id);

        if ($data === null) {
            return $this->failNotFound('Anggota tidak ditemukan');
        }

        return $this->respond($data);
    }

    public function create()
    {
        $data = $this->request->getJSON(true);

        if (! $this->model->save($data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        $data['id'] = $this->model->getInsertID();

        return $this->respondCreated($data, 'Anggota berhasil ditambahkan');
    }

    public function update($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Anggota tidak ditemukan');
        }

        $data = $this->request->getJSON(true);

        if (! $this->model->update($id, $data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respond($this->model->find($id), 200, 'Anggota berhasil diupdate');
    }

    public function delete($id = null)
    {
        $existing = $this->model->find($id);
        if ($existing === null) {
            return $this->failNotFound('Anggota tidak ditemukan');
        }

        $this->model->delete($id);

        return $this->respondDeleted(['id' => $id], 'Anggota berhasil dihapus');
    }
}