<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Welcome to Your Workspace</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f5f7; margin: 0; padding: 20px; color: #333; }
        .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .logo { font-size: 24px; font-weight: bold; color: #2563eb; margin-bottom: 24px; }
        h1 { font-size: 22px; margin-bottom: 16px; color: #111827; }
        p { font-size: 15px; line-height: 1.6; color: #4b5563; }
        .box { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; margin: 24px 0; }
        .box-item { margin-bottom: 8px; font-size: 14px; }
        .box-item:last-child { margin-bottom: 0; }
        .label { font-weight: 600; color: #374151; }
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { background-color: #2563eb; color: #ffffff !important; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block; }
        .footer { font-size: 13px; color: #9ca3af; text-align: center; margin-top: 32px; border-top: 1px solid #e5e7eb; padding-top: 16px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">Multi Tenant SaaS</div>
        
        <h1>Welcome aboard, {{ $owner->name }}!</h1>
        <p>Your multi-tenant workspace for <strong>{{ $company->name }}</strong> has been created and is ready to use.</p>
        
        <div class="box">
            <div class="box-item"><span class="label">Workspace:</span> {{ $company->name }}</div>
            <div class="box-item"><span class="label">Your Login Email:</span> {{ $owner->email }}</div>
            <div class="box-item"><span class="label">Workspace URL:</span> <a href="{{ $loginUrl }}">{{ $loginUrl }}</a></div>
        </div>

        <p>Bookmark your workspace link — this is where you and your team will sign in:</p>

        <div class="btn-container">
            <a href="{{ $loginUrl }}" class="btn">Sign In to Workspace</a>
        </div>

        <p>If the button above does not work, copy and paste this link into your browser:<br>
            <a href="{{ $loginUrl }}" style="word-break: break-all; color: #2563eb;">{{ $loginUrl }}</a>
        </p>

        <div class="footer">
            &copy; {{ date('Y') }} MultiTenantSaaS Inc. All rights reserved.
        </div>
    </div>
</body>
</html>