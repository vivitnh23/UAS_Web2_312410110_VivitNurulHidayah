<?php

namespace App\Models;

use CodeIgniter\Model;

class PeminjamanModel extends Model
{
    protected $table            = 'peminjaman';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useTimestamps    = false;
    protected $allowedFields    = [
        'buku_id',
        'anggota_id',
        'tgl_pinjam',
        'tgl_kembali',
        'status',
    ];

    protected $validationRules = [
        'buku_id'    => 'required|numeric',
        'anggota_id' => 'required|numeric',
        'tgl_pinjam' => 'required|valid_date',
    ];

    /**
     * Ambil semua data peminjaman beserta judul buku & nama anggota
     */
    public function getAllWithRelasi()
    {
        return $this->select('peminjaman.*, buku.judul, anggota.nama as nama_anggota')
            ->join('buku', 'buku.id = peminjaman.buku_id', 'left')
            ->join('anggota', 'anggota.id = peminjaman.anggota_id', 'left')
            ->findAll();
    }
}