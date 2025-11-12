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
        Schema::create('game_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('level')->default(1);
            $table->string('game_type')->index(); // 'huruf', 'kata', 'kalimat', etc.
            $table->integer('score')->default(0);
            $table->integer('max_score')->default(0);
            $table->integer('attempts')->default(0);
            $table->integer('time_spent')->default(0); // in seconds
            $table->boolean('is_completed')->default(false);
            $table->json('detailed_stats')->nullable(); // {correct: 10, wrong: 2, hints: 1}
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();

            // Composite index for faster queries
            $table->index(['user_id', 'level', 'game_type']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('game_progress');
    }
};
