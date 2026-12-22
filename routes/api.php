<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CompanyController;
use App\Http\Controllers\TenantRegistrationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/register', [TenantRegistrationController::class, 'register']);

Route::middleware('tenant')->group(function(){
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot_password', [AuthController::class, 'forgot_password']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword'])
    ->name('password.reset');
    Route::get('/companies', [CompanyController::class, 'index']);
    Route::post('/add_company', [CompanyController::class, 'addCompany']);
});