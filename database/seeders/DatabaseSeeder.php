<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Ne pas exécuter ces seeders de test en production
        if (app()->environment('production')) {
            $this->command->warn('Le seeding des comptes a été ignoré en production pour des raisons de sécurité.');

            return;
        }
        $this->call(CategorySeeder::class);

        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@digifix.com',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);

        User::factory()->create([
            'name' => 'Client User',
            'email' => 'client@digifix.com',
            'password' => bcrypt('password'),
            'is_admin' => false,
        ]);
    }
}
