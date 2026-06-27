<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\UserModel;

class Auth extends BaseController
{
    /**
     * POST /api/login
     * Body JSON: { "username": "admin", "password": "admin123" }
     */
    public function login()
    {
        $data = $this->request->getJSON(true);

        if (empty($data['username']) || empty($data['password'])) {
            return $this->response->setStatusCode(400)->setJSON([
                'message' => 'Username dan password wajib diisi',
            ]);
        }

        $model = new UserModel();
        $user  = $model->where('username', $data['username'])->first();

        if (! $user || ! password_verify($data['password'], $user['password'])) {
            return $this->response->setStatusCode(401)->setJSON([
                'message' => 'Username atau password salah',
            ]);
        }

        // Token sederhana: base64(id|username|timestamp)
        $payload = $user['id'] . '|' . $user['username'] . '|' . time();
        $token   = base64_encode($payload);

        return $this->response->setStatusCode(200)->setJSON([
            'message'  => 'Login berhasil',
            'token'    => $token,
            'username' => $user['username'],
        ]);
    }
}