<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DonationCaseController;
use App\Http\Controllers\DonationController;
use App\Http\Controllers\AuthController;

Route::get('/', [DonationCaseController::class, 'index']);

Route::post('/cases', [DonationCaseController::class, 'store'])
    ->middleware('auth')
    ->name('cases.store');
Route::delete('/cases/{id}', [DonationCaseController::class, 'destroy'])
    ->middleware('auth')
    ->name('cases.destroy');
Route::patch('/cases/{id}/complete', [DonationCaseController::class, 'complete'])
    ->middleware('auth')
    ->name('cases.complete');

Route::post('/donate', [DonationController::class, 'store'])
    ->middleware('auth')
    ->name('donations.store');

// Authentication
Route::post('/register', [AuthController::class, 'register'])
    ->name('register');

Route::post('/login', [AuthController::class, 'login'])
    ->name('login');

Route::post('/logout', [AuthController::class, 'logout'])
    ->name('logout');
Route::get('/stats', [DonationController::class, 'stats'])
    ->middleware('auth')
    ->name('stats');
Route::get('/reports', [DonationController::class, 'reports'])
    ->middleware('auth')
    ->name('reports');