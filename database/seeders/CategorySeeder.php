<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Sites Web', 'slug' => 'sites-web', 'description' => '🌐'],
            ['name' => 'E-commerce', 'slug' => 'e-commerce', 'description' => '🛒'],
            ['name' => 'Applications', 'slug' => 'applications', 'description' => '📱'],
            ['name' => 'Design', 'slug' => 'design', 'description' => '🎨'],
            ['name' => 'SEO / Marketing', 'slug' => 'seo-marketing', 'description' => '📈'],
            ['name' => 'Automatisation', 'slug' => 'automatisation', 'description' => '⚙️'],
            ['name' => 'Besoin Spécifique', 'slug' => 'besoin-specifique', 'description' => '💎'],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
