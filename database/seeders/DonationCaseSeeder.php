<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\DonationCase;

class DonationCaseSeeder extends Seeder
{
    public function run(): void
    {
        $cases = [
            [
                'id' => 'case-001',
                'title' => 'مساعدة أسرة محتاجة',
                'description' => 'توفير الاحتياجات الأساسية لأسرة تمر بظروف صعبة.',
                'amount' => 10000,
                'collected' => 2500,
                'status' => 'active',
                'emoji' => '❤️',
                'category' => 'food',
                'location' => 'القاهرة',
            ],
            [
                'id' => 'case-002',
                'title' => 'دعم تعليم الأطفال',
                'description' => 'المساهمة في توفير الأدوات المدرسية للأطفال.',
                'amount' => 8000,
                'collected' => 3000,
                'status' => 'active',
                'emoji' => '📚',
                'category' => 'education',
                'location' => 'الجيزة',
            ],
            [
                'id' => 'case-003',
                'title' => 'مساعدة مريض',
                'description' => 'المساهمة في توفير تكاليف العلاج والرعاية الصحية.',
                'amount' => 15000,
                'collected' => 5000,
                'status' => 'active',
                'emoji' => '🏥',
                'category' => 'health',
                'location' => 'سوهاج',
            ],
            [
                'id' => 'case-004',
                'title' => 'توفير سكن آمن',
                'description' => 'المساعدة في تحسين ظروف السكن لأسرة محتاجة.',
                'amount' => 20000,
                'collected' => 7000,
                'status' => 'active',
                'emoji' => '🏠',
                'category' => 'housing',
                'location' => 'الإسكندرية',
            ],
        ];

        foreach ($cases as $case) {
            DonationCase::updateOrCreate(
                ['id' => $case['id']],
                $case
            );
        }
    }
}
