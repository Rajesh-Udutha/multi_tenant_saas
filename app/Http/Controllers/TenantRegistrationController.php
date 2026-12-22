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
use App\Services\CompanyService;
use Illuminate\Support\Str;

class TenantRegistrationController extends Controller
{
    //
    public function register(Request $request, CompanyService $service)
    {
        $validated = $request->validate([
            'company_name' => ['required', 'string', 'max:50'],
            'subdomain'    => ['required', 'string', 'alpha_dash', 'min:3', 'max:50', 'unique:companies,subdomain'],
            'name'         => ['required', 'string', 'max:255'],
            'email'        => ['required', 'string', 'email', 'max:255'],
            'password'     => ['required', 'confirmed', 'min:8'],
        ]);

        $response = $service->createCompany($validated, $validated["password"]);

        return response()->json([
            "success" => $response['success'],
            "message" => $response["message"],
            "loginUrl" => $response["loginUrl"] ?? "",
            "company" => $response["company"] ?? []
        ], $response["statusCode"]);
    }
}
