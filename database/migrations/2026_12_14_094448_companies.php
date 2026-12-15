<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        //
        Schema::create('companies', function (Blueprint $table) {
            // 1. Primary Identification
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('slug')->unique()->comment('URL identifier e.g., app.com/{slug}');
            // 2. Tenancy & Domain Routing
            $table->string('subdomain')->unique()->nullable()->comment('Subdomain e.g., acme.yourapp.com');
            $table->string('custom_domain')->unique()->nullable()->comment('Custom branded domain e.g., portal.acme.com');
            // 3. Ownership & Contact Details
            $table->foreignId('owner_id')
            ->nullable()
            ->constrained('users')
            ->nullOnDelete();
            $table->string('billing_email')->nullable();
            $table->string('phone', 30)->nullable();
            // 4. Lifecycle & Subscription Status
            $table->string('status', 30)->default('trialing')->index()
            ->comment('trialing, active, past_due, suspended, cancelled');
            $table->timestamp('trial_ends_at')->nullable();
            $table->timestamp('suspended_at')->nullable();
            $table->string('suspension_reason')->nullable();
            // Billing Provider Identifiers (e.g. Laravel Cashier / Stripe)
            $table->string('stripe_id')->nullable()->index();
            $table->string('pm_type')->nullable();
            $table->string('pm_last_four', 4)->nullable();
            // 5. Localization & Branding
            $table->string('logo_path')->nullable();
            $table->string('timezone', 50)->default('UTC');
            $table->string('currency', 3)->default('USD');
            $table->string('locale', 10)->default('en');
            // 6. Extensible Tenant Settings & Feature Flags
            $table->json('settings')->nullable();
            // 7. Audit & Soft Deletion
            $table->timestamps();
            $table->softDeletes()->comment('Grace period for tenant data recovery before hard deletion');
            // Composite index for query performance
            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
        Schema::dropIfExists('companies');
    }
};
