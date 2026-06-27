<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

/**
 * Filter ini melindungi endpoint POST, PUT, DELETE.
 * Request harus melampirkan header:
 *   Authorization: Bearer <token>
 *
 * Token dihasilkan dari Api\Auth::login()
 */
class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $authHeader = $request->getHeaderLine('Authorization');

        if (empty($authHeader) || ! str_starts_with($authHeader, 'Bearer ')) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['message' => 'Unauthorized: token tidak ditemukan']);
        }

        $token   = trim(str_replace('Bearer', '', $authHeader));
        $decoded = base64_decode($token, true);

        if ($decoded === false || count(explode('|', $decoded)) !== 3) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['message' => 'Unauthorized: token tidak valid']);
        }

        // Token valid -> request dilanjutkan ke controller
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // tidak digunakan
    }
}