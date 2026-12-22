<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\User;
use App\Services\CompanyService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CompanyController extends Controller
{
    //
    public function index(){
        $companies = Company::select("id", "name", "slug", "subdomain", "status","created_at")->latest()->get();

        return response()->json([
            "status"=>true,
            "data"=>$companies
        ]);
    }

    public function addCompany(Request $request, CompanyService $service){
        $validated = $request->validate([
            'company_name' => ['required', 'string', 'max:50'],
            'subdomain'    => ['required', 'string', 'alpha_dash', 'min:3', 'max:50', 'unique:companies,subdomain'],
            'name'         => ['required', 'string', 'max:255'],
            'email'        => ['required', 'string', 'email', 'max:255'],
        ]);

        $response = $service->createCompany($validated, null);

        return response()->json([
            "success"=>$response['success'],
            "message"=>$response["message"],
            "loginUrl"=> $response["loginUrl"]?? "",
            "company"=>$response["company"] ?? []
        ], $response["statusCode"]);
    }
}
