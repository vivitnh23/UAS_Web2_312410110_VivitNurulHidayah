<?php

namespace App\Models;

use CodeIgniter\Model;

class AnggotaModel extends Model
{
    protected $table            = 'anggota';
    protected $primaryKey       = 'id';
    protected $returnType       = 'array';
    protected $useTimestamps    = false;
    protected $allowedFields    = ['nama', 'email', 'no_hp'];

    protected $validationRules = [
        'nama'  => 'required|min_length[2]|max_length[100]',
        'email' => 'required|valid_email',
    ];
}