<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;
use CodeIgniter\Filters\Cors;
use CodeIgniter\Filters\CSRF;
use CodeIgniter\Filters\DebugToolbar;
use CodeIgniter\Filters\ForceHTTPS;
use CodeIgniter\Filters\Honeypot;
use CodeIgniter\Filters\InvalidChars;
use CodeIgniter\Filters\PageCache;
use CodeIgniter\Filters\PerformanceMetrics;
use CodeIgniter\Filters\SecureHeaders;

// File ini sudah ada secara default di CodeIgniter 4.
// Tambahkan / ubah bagian yang ditandai komentar "=== TAMBAHAN E-LIBRARY ==="

class Filters extends BaseConfig
{
    /**
     * @var array<string, class-string|list<class-string>>
     */
    public array $aliases = [
        'csrf'          => CSRF::class,
        'toolbar'       => DebugToolbar::class,
        'honeypot'      => Honeypot::class,
        'invalidchars'  => InvalidChars::class,
        'secureheaders' => SecureHeaders::class,
        'cors'          => Cors::class,
        'forcehttps'    => ForceHTTPS::class,
        'pagecache'     => PageCache::class,
        'performance'   => PerformanceMetrics::class,

        // === TAMBAHAN E-LIBRARY ===
        'corsfilter' => \App\Filters\CorsFilter::class,
        'authfilter' => \App\Filters\AuthFilter::class,
    ];

    /**
     * List filter yang dijalankan untuk SETIAP request.
     */
    public array $globals = [
        'before' => [
            // === TAMBAHAN E-LIBRARY: CORS aktif global ===
            'corsfilter',
        ],
        'after' => [
            'corsfilter',
        ],
    ];

    public array $methods = [];

    /**
     * Filter per-route (lihat juga Routes.php).
     */
    public array $filters = [];
}