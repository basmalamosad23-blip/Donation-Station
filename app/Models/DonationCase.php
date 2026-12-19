<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class DonationCase extends Model
{
    protected $table = 'cases';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'title',
        'description',
        'amount',
        'collected',
        'status',
        'emoji',
        'category',
        'location',
    ];

    protected static function booted()
    {
        static::creating(function ($case) {
            if (!$case->id) {
                $case->id = (string) Str::uuid();
            }
        });
    }
    public function donations()
{
    return $this->hasMany(Donation::class, 'case_id', 'id');
}
}