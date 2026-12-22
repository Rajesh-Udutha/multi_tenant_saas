<?php

namespace App\Providers;

use App\Models\Company;
use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
        ResetPassword::createUrlUsing(function (User $user, string $token){
            $subdomain = Company::where("id",$user->company_id)->value("subdomain");
            $centralDomain = config('app.central_domain', 'localhost:5173');
            $schema = app()->environment('local') ? 'http' :'https';
            $frontendUrl = $subdomain ? "{$schema}://{$subdomain}.{$centralDomain}" : (request()->header('Origin') ?? env('FRONTEND_URL', 'http://localhost:5173'));
            
            return "{$frontendUrl}/reset-password?token={$token}&email=".urlencode($user->email);
        });
    }
}
