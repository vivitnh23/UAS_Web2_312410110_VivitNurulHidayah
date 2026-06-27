<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

// =========================================================
// API ROUTES - E-LIBRARY
// =========================================================
$routes->group('api', function (RouteCollection $routes) {

    // ---------- PREFLIGHT (CORS) ----------
    $routes->options('(:any)', static function () {
        return service('response')
            ->setHeader('Access-Control-Allow-Origin', '*')
            ->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
            ->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept')
            ->setStatusCode(200);
    });

    // ---------- AUTH (PUBLIC) ----------
    $routes->post('login', 'Api\Auth::login');

    // ---------- UPLOAD (PROTECTED) ----------
    $routes->post('upload/cover', 'Api\Upload::cover', ['filter' => 'authfilter']);

    // ---------- GET (PUBLIC) ----------
    $routes->get('buku',              'Api\Buku::index');
    $routes->get('buku/(:num)',       'Api\Buku::show/$1');
    $routes->get('kategori',          'Api\Kategori::index');
    $routes->get('kategori/(:num)',   'Api\Kategori::show/$1');
    $routes->get('penulis',           'Api\Penulis::index');
    $routes->get('penulis/(:num)',    'Api\Penulis::show/$1');
    $routes->get('anggota',           'Api\Anggota::index');
    $routes->get('anggota/(:num)',    'Api\Anggota::show/$1');
    $routes->get('peminjaman',        'Api\Peminjaman::index');
    $routes->get('peminjaman/(:num)', 'Api\Peminjaman::show/$1');

    // ---------- POST / PUT / DELETE (PROTECTED) ----------
    $routes->group('', ['filter' => 'authfilter'], function (RouteCollection $routes) {

        $routes->post('buku',               'Api\Buku::create');
        $routes->put('buku/(:num)',          'Api\Buku::update/$1');
        $routes->delete('buku/(:num)',       'Api\Buku::delete/$1');

        $routes->post('kategori',            'Api\Kategori::create');
        $routes->put('kategori/(:num)',      'Api\Kategori::update/$1');
        $routes->delete('kategori/(:num)',   'Api\Kategori::delete/$1');

        $routes->post('penulis',             'Api\Penulis::create');
        $routes->put('penulis/(:num)',       'Api\Penulis::update/$1');
        $routes->delete('penulis/(:num)',    'Api\Penulis::delete/$1');

        $routes->post('anggota',             'Api\Anggota::create');
        $routes->put('anggota/(:num)',       'Api\Anggota::update/$1');
        $routes->delete('anggota/(:num)',    'Api\Anggota::delete/$1');

        $routes->post('peminjaman',          'Api\Peminjaman::create');
        $routes->put('peminjaman/(:num)',    'Api\Peminjaman::update/$1');
        $routes->delete('peminjaman/(:num)', 'Api\Peminjaman::delete/$1');
    });
});
