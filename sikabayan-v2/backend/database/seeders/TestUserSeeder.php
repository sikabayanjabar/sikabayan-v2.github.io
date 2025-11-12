<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin Test',
            'email' => 'admin@sikabayan.com',
            'password' => Hash::make('password123'),
        ]);

        User::create([
            'name' => 'Student Test',
            'email' => 'student@sikabayan.com',
            'password' => Hash::make('password123'),
        ]);

        $this->command->info('Test users created successfully!');
        $this->command->info('Email: admin@sikabayan.com | Password: password123');
        $this->command->info('Email: student@sikabayan.com | Password: password123');
    }
}
