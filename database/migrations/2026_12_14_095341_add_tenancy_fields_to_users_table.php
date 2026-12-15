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
        Schema::table('users', function (Blueprint $table) {
            //
            Schema::table('users', function (Blueprint $table) {
                //
                // 1. Foreign key to companies table (nullable allows platform superadmins)
                // Use foreignUuid if companies.id is UUID, otherwise use foreignId
                $table->foreignUuid('company_id')
                ->nullable()
                ->after('id')
                ->constrained('companies')
                ->cascadeOnDelete();
                // 2. Role within the tenant
                $table->string('role', 30)
                ->default('member')
                ->after('email')
                ->comment('owner, admin, member, viewer');
                // 3. User status inside tenant
                $table->string('status', 30)
                ->default('active')
                ->after('role')
                ->comment('active, invited, suspended');
                // 4. Invitation tracking for onboarding team members
                $table->timestamp('invitation_accepted_at')->nullable()->after('status');
                $table->foreignId('invited_by_id')->nullable()->after('invitation_accepted_at')->constrained('users')->nullOnDelete();
                // 5. Index for fast tenant user lookups
                $table->index(['company_id', 'status']);
            });
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Always drop foreign keys and indexes before dropping columns
            $table->dropIndex(['company_id', 'status']);
            $table->dropConstrainedForeignId('invited_by_id');
            $table->dropForeign(['company_id']);
            $table->dropColumn([
                'company_id',
                'role',
                'status',
                'invitation_accepted_at',
                'invited_by_id',
            ]);
        });
    }
};
