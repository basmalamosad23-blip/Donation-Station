<?php

namespace App\Http\Controllers;

use App\Models\Donation;
use App\Models\DonationCase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class DonationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'case_id' => ['required', 'exists:cases,id'],
            'donor' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:20'],
            'amount' => ['required', 'numeric', 'gt:0'],
            'method' => ['required', Rule::in(['card', 'bank', 'wallet', 'mobile'])],
            'message' => ['nullable', 'string'],
        ]);

        $donation = DB::transaction(function () use ($validated) {
            $case = DonationCase::where('id', $validated['case_id'])
                ->lockForUpdate()
                ->firstOrFail();

            $remaining = (float) $case->amount - (float) $case->collected;

            if ($case->status !== 'active' ||
                (float) $validated['amount'] > $remaining) {
                abort(422, 'المبلغ أكبر من المبلغ المتبقي للحالة.');
            }

            $donation = Donation::create([
                'id' => (string) Str::uuid(),
                'case_id' => $case->id,
                'donor' => $validated['donor'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'amount' => $validated['amount'],
                'method' => $validated['method'],
                'message' => $validated['message'] ?? null,
                'date' => now(),
            ]);

            $case->collected += $validated['amount'];

            if ($case->collected >= $case->amount) {
                $case->status = 'completed';
            }

            $case->save();

            return $donation;
        });

        return response()->json([
            'message' => 'تم تسجيل التبرع بنجاح',
            'donation' => $donation,
        ]);
    }
public function stats()
{
    return response()->json([
        'totalDonors' => Donation::distinct('email')->count('email'),

        'totalAmount' => Donation::sum('amount'),

        'activeCases' => DonationCase::where('status', 'active')->count(),

        'completedCases' => DonationCase::where('status', 'completed')->count(),

        'latestDonations' => Donation::with('donationCase')
            ->latest('date')
            ->take(5)
            ->get()
            ->map(function ($donation) {
                return [
                    'donor' => $donation->donor,
                    'amount' => $donation->amount,
                    'date' => $donation->date,
                    'caseTitle' => $donation->donationCase?->title,
                ];
            }),
    ]);
}
public function reports()
{
    return response()->json([
        'totalAmount' => Donation::sum('amount'),

        'donationCount' => Donation::count(),

        'casesReport' => DonationCase::withSum('donations', 'amount')
            ->get()
            ->map(function ($case) {
                return [
                    'title' => $case->title,
                    'amount' => $case->amount,
                    'collected' => $case->collected,
                    'donationsCount' => $case->donations()->count(),
                    'status' => $case->status,
                ];
            }),

        'donations' => Donation::with('donationCase')
            ->latest('date')
            ->get()
            ->map(function ($donation) {
                return [
                    'donor' => $donation->donor,
                    'caseTitle' => $donation->donationCase?->title,
                    'amount' => $donation->amount,
                    'date' => $donation->date,
                    'status' => $donation->donationCase?->status,
                ];
            }),
    ]);
}
}
