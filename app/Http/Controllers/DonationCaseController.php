<?php

namespace App\Http\Controllers;

use App\Models\DonationCase;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class DonationCaseController extends Controller
{
    public function index()
    {
        $cases = DonationCase::all();

        return view('home', compact('cases'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'amount' => 'required|numeric|min:100',
            'category' => 'required|in:food,education,health,housing,other',
            'location' => 'required|string|max:255',
            'emoji' => 'nullable|string|max:10',
        ]);

        $case = DonationCase::create([
            'id' => (string) Str::uuid(),
            'title' => $validated['title'],
            'description' => $validated['description'],
            'amount' => $validated['amount'],
            'collected' => 0,
            'status' => 'active',
            'category' => $validated['category'],
            'location' => $validated['location'],
            'emoji' => $validated['emoji'] ?? '❤️',
        ]);

        return response()->json([
            'message' => 'تمت إضافة الحالة بنجاح',
            'case' => $case,
        ], 201);
        
    }
    public function destroy($id)
{
    $case = DonationCase::findOrFail($id);

    if ($case->donations()->exists()) {
        return response()->json([
            'message' => 'لا يمكن حذف حالة لديها تبرعات مسجلة.'
        ], 409);
    }

    $case->delete();

    return response()->json([
        'message' => 'تم حذف الحالة بنجاح'
    ]);
}
public function complete($id)
{
    $case = DonationCase::findOrFail($id);

    $case->update([
        'status' => 'completed'
    ]);

    return response()->json([
        'message' => 'تم إكمال الحالة بنجاح',
        'case' => $case
    ]);
}
}
