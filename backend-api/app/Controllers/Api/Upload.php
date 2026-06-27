<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;

/**
 * POST /api/upload
 * Menerima file gambar, menyimpan ke public/uploads/covers/
 * Return: { "url": "http://localhost:8080/uploads/covers/namafile.jpg" }
 */
class Upload extends BaseController
{
    public function cover()
    {
        $file = $this->request->getFile('cover');

        if (! $file || ! $file->isValid()) {
            return $this->response->setStatusCode(400)->setJSON([
                'message' => 'File tidak valid atau tidak ada file yang dikirim',
            ]);
        }

        // Validasi tipe file
        $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (! in_array($file->getMimeType(), $allowedTypes)) {
            return $this->response->setStatusCode(400)->setJSON([
                'message' => 'Tipe file tidak didukung. Gunakan JPG, PNG, GIF, atau WEBP.',
            ]);
        }

        // Validasi ukuran (max 2MB)
        if ($file->getSizeByUnit('mb') > 2) {
            return $this->response->setStatusCode(400)->setJSON([
                'message' => 'Ukuran file maksimal 2MB',
            ]);
        }

        // Buat nama file unik
        $newName = $file->getRandomName();

        // Simpan ke public/uploads/covers/
        $uploadPath = FCPATH . 'uploads/covers/';
        if (! is_dir($uploadPath)) {
            mkdir($uploadPath, 0755, true);
        }

        $file->move($uploadPath, $newName);

        // Return URL publik
        $baseURL = base_url();
        $url = rtrim($baseURL, '/') . '/uploads/covers/' . $newName;

        return $this->response->setStatusCode(200)->setJSON([
            'message' => 'Upload berhasil',
            'url'     => $url,
            'filename' => $newName,
        ]);
    }
}
