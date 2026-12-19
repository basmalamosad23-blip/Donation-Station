<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Donation extends Model
{
    protected $table = 'donations';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'case_id',
        'donor',
        'email',
        'phone',
        'amount',
        'method',
        'message',
        'date',
    ];

    protected $casts = [
        'date' => 'datetime',
        'amount' => 'decimal:2',
    ];

    protected static function booted()
    {
        static::creating(function ($donation) {
            if (!$donation->id) {
                $donation->id = (string) Str::uuid();
            }
        });
    }

    public function donationCase()
    {
        return $this->belongsTo(DonationCase::class, 'case_id');
    }
    public function donations()
{
    return $this->hasMany(Donation::class, 'case_id', 'id');
}
}