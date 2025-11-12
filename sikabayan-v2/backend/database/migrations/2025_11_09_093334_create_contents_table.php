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
        Schema::create('contents', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['huruf', 'kata', 'kalimat', 'cerita', 'video', 'audio'])->index();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('file_path')->nullable(); // /audio/huruf-a.mp3
            $table->string('thumbnail')->nullable(); // /img/huruf-a.jpg
            $table->integer('level')->default(1)->index();
            $table->integer('order')->default(0); // Display order
            $table->json('metadata')->nullable(); // {duration: 120, difficulty: 'easy'}
            $table->boolean('is_active')->default(true);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            // Index for filtering
            $table->index(['type', 'level', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contents');
    }
};
