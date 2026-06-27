<?php

namespace App\Models;

use CodeIgniter\Model;

class KategoriModel extends Model
{
    protected $table            = 'kategori';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useTimestamps    = false;
    protected $allowedFields    = ['nama_kategori'];

    protected $validationRules = [
        'nama_kategori' => 'required|min_length[2]|max_length[100]',
    ];
}