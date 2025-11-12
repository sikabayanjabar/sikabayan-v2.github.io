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
            $table->string('avatar')->nullable()->after('email');
            $table->enum('role', ['admin', 'teacher', 'student'])->default('student')->after('avatar');
            $table->integer('total_score')->default(0)->after('role');
            $table->integer('level')->default(1)->after('total_score');
            $table->json('preferences')->nullable()->after('level');
            $table->timestamp('last_login_at')->nullable()->after('preferences');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['avatar', 'role', 'total_score', 'level', 'preferences', 'last_login_at']);
        });
    }
};
