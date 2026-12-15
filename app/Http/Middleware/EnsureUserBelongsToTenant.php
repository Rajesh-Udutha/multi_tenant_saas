<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserBelongsToTenant
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $tenant = app('tenant');
        $user = $request->user();
        if ($user && $tenant && $user->company_id !== $tenant->id) {
            // Optional: Logout user / revoke token if needed
            // $request->user()->currentAccessToken()?->delete(); // For Sanctum
            
            return response()->json([
                'success' => false,
                'message' => 'No user exists with the provided tenant.'
            ], 403); // 403 Forbidden is standard for tenant mismatch
        }
        return $next($request);
    }
}
