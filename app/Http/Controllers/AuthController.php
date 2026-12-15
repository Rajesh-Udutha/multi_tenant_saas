<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email'        => ['required', 'string', 'email', 'max:255'],
            'password'     => ['required',  'min:8'],
        ]);
        
        $user = User::where('email', $validated['email'])->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'No user exists with the provided details'
            ], 422);
        }

        $company = app("tenant");
        
        if ($company && $company->id !== $user->company_id) {
            return response()->json([
                'success' => false,
                'message' => 'No user exists with the provided tenant'
            ], 422);
        }
        
        
        if (!$user || !Hash::check($validated["password"], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password.'
            ], 422);
        }
        
        
        $user->tokens()->delete();
        
        $token = $user->createToken('react-app')->plainTextToken;
        
        
        
        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'token_type' => "Bearer",
            'token' => $token,
            'success' => true,
            'message' => 'Logged in successfully.'
        ], 200);
    }
    
    //forgot password
    public function forgot_password(Request $request)
    {
        $request->validate(['email' => 'required|email']);
        $user = User::where('email', $request->email)->first();
        
        $company = app("tenant");
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'No user exists with the provided details'
            ], 422);
        }
        
        if ($company && $company->id !== $user->company_id) {
            return response()->json([
                'success' => false,
                'message' => 'No user exists with the provided tenant'
            ], 422);
        }
        
        if (!$user) {
            return response()->json([
                'message' => 'No user found with provided email.'
            ], 422);
        }
        
        
        
        $status = Password::sendResetLink(
            $request->only('email')
            );
        
        return $status === Password::RESET_LINK_SENT ?
        response()->json(['message' => 'Reset link has been sent to the email.'], 200)
        : response()->json(['message' => __($status)]);
    }
    
    //resetting password
    public function resetPassword(Request $request)
    {
        
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed'
        ]);
        
        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->setRememberToken(Str::random(60));
                
                $user->save();
                
                event(new PasswordReset($user));
            }
            );
        
        return $status === Password::PASSWORD_RESET
        ? response()->json(['message' => 'Password has been reset successfully.'], 200)
        : response()->json(['message' => __($status)]);
    }
    
    
    public function user(Request $request)
    {
        
        $user = $request->user();
        return response()->json([
            'success' => true,
            'user' => $user->only(['id', 'name', 'email']),
        ]);
    }
}
