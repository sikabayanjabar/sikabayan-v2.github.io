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
        Schema::create('user_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('current_level')->default(1);
            $table->integer('total_levels_completed')->default(0);
            $table->integer('total_score')->default(0);
            $table->integer('total_time_spent')->default(0); // in seconds
            $table->decimal('completion_percentage', 5, 2)->default(0.00);
            $table->integer('huruf_completed')->default(0); // Level huruf completed
            $table->integer('kata_completed')->default(0); // Level kata completed
            $table->integer('kalimat_completed')->default(0); // Level kalimat completed
            $table->json('achievements')->nullable(); // ['first_game', 'level_5', 'perfect_score']
            $table->timestamps();

            $table->unique('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_progress');
    }
};
