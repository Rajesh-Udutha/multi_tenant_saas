<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    //
    use HasFactory, HasUuids, SoftDeletes;
    
    protected $fillable = [
        'name', 'slug', 'subdomain', 'custom_domain', 'owner_id', 'billing_email', 'phone', 'status',
        'trial_end_at',  'suspended_at', 'suspension_reason','stripe_id','pm_type', 'pm_last_four',
        'logo_path', 'timezone', 'currency','locale', 'settings',
    ];
    
    protected function casts(): array{
        return  [
            'settings' => 'array',
            'trial_ends_at' => 'datetime',
            'suspended_at' => 'datetime',
        ];
    }
    
    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'owner_id');
    }
    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }
    public function isActive(): bool
    {
        return in_array($this->status, ['active', 'trialing']) && is_null($this->suspended_at);
    }
}
