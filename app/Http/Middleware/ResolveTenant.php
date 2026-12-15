<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\Company;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveTenant
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $host = $request->getHost();
        $parts = explode(".", $host);
        
        if(count($parts)<2){
            return response()->json([
                'message'=>'Tenant not found.'
            ], 404);
        }
        $tenant = $parts[0];
        
        $company = Company::where('subdomain', $tenant)->first();
        if(!$company){
            return response()->json([
                'message'=>'Invalid tenant.'
            ], 404);
        }
        
        app()->instance('tenant', $company);
        return $next($request);
    }
}
