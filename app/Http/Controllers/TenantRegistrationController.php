<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Company;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\WorkspaceWelcomeMail;
use Illuminate\Support\Str;

class TenantRegistrationController extends Controller
{
    //
    public function register(Request $request){
        $validated = $request->validate([
            'company_name' => ['required', 'string', 'max:50'],
            'subdomain'    => ['required', 'string', 'alpha_dash', 'min:3', 'max:50', 'unique:companies,subdomain'],
            'name'         => ['required', 'string', 'max:255'],
            'email'        => ['required', 'string', 'email', 'max:255'],
            'password'     => ['required', 'confirmed', 'min:8'],
        ]);
        
        try{
            [$company, $owner] = DB::transaction(function() use ($validated){
                //create company
                $company = Company::create([
                    'name'      => $validated['company_name'],
                    'slug'      => Str::slug($validated['company_name']),
                    'subdomain' => strtolower($validated['subdomain']),
                    'status'    => 'trialing',
                    'trial_ends_at' => now()->addDays(14),
                ]);
                
                //owner creation
                $owner = User::create([
                    'company_id' => $company->id,
                    'name'       => $validated['name'],
                    'email'      => $validated['email'],
                    'password'   => Hash::make($validated['password']),
                    'role'       => 'owner',
                    'status'     => 'active',
                ]);
                
                // 3. Link owner back to company
                $company->update(['owner_id' => $owner->id]);
                
                return [$company, $owner];
                
            });
            
                // 2. Build the tenant redirect URL
                $centralDomain = config('app.central_domain', 'localhost:5173'); // or your app domain
                $loginUrl = "https://{$company->subdomain}.{$centralDomain}/login";
                
                //         $mailable = (new WorkspaceWelcomeMail($company, $owner, $loginUrl))->afterCommit();
                
                // Mail::to($owner->email)->queue($mailable);
                Mail::to($owner->email)
                ->send(
                    new WorkspaceWelcomeMail($company, $owner, $loginUrl)
                    );
                // 3. Return JSON to React (Status 201 Created)
                return response()->json([
                    'success' => true,
                    'message' => 'Workspace created successfully.',
                    'login_url' => $loginUrl,
                    'company' => $company,
                ], 201);
                
        }catch(\Throwable $e){
            Log::error('Workspace registration failed', [
                'message' => $e->getMessage(),
                'trace'   => $e->getTraceAsString(),
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Unable to create workspace. Please try again.',
            ], 500);
        }
    }
}
