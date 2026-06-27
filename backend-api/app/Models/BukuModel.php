<?php

namespace App\Models;

use CodeIgniter\Model;

class BukuModel extends Model
{
    protected $table            = 'buku';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useTimestamps    = false;
    protected $allowedFields    = [
        'judul',
        'kategori_id',
        'penulis_id',
        'stok',
        'status_peminjaman',
        'cover',
    ];

    protected $validationRules = [
        'judul' => 'required|min_length[2]|max_length[150]',
        'stok'  => 'permit_empty|numeric',
    ];

    /**
     * Ambil semua buku beserta nama kategori & penulis (JOIN)
     */
    public function getAllWithRelasi()
    {
        return $this->select('buku.*, kategori.nama_kategori, penulis.nama_penulis, penulis.penerbit')
            ->join('kategori', 'kategori.id = buku.kategori_id', 'left')
            ->join('penulis', 'penulis.id = buku.penulis_id', 'left')
            ->findAll();
    }

    public function getOneWithRelasi($id)
    {
        return $this->select('buku.*, kategori.nama_kategori, penulis.nama_penulis, penulis.penerbit')
            ->join('kategori', 'kategori.id = buku.kategori_id', 'left')
            ->join('penulis', 'penulis.id = buku.penulis_id', 'left')
            ->find($id);
    }
}