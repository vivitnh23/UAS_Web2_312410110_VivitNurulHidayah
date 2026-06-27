<?php

namespace App\Models;

use CodeIgniter\Model;

class PenulisModel extends Model
{
    protected $table            = 'penulis';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useTimestamps    = false;
    protected $allowedFields    = ['nama_penulis', 'penerbit'];

    protected $validationRules = [
        'nama_penulis' => 'required|min_length[2]|max_length[100]',
    ];
}