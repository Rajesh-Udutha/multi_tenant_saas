import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  Search, 
  Globe, 
  Sparkles,  
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [workspaceSlug, setWorkspaceSlug] = useState('');
  const [recentTenant, setRecentTenant] = useState(null);
  const [error, setError] = useState('');

  // Check if a tenant was previously accessed on this device
  useEffect(() => {
    const savedTenant = localStorage.getItem('tenant_slug');
    const savedName = localStorage.getItem('tenant_name');
    if (savedTenant) {
      setRecentTenant({ slug: savedTenant, name: savedName || savedTenant });
    }
  }, []);

  const handleWorkspaceRedirect = (e) => {
    e.preventDefault();
    const cleanSlug = workspaceSlug.trim().toLowerCase();
    
    if (!cleanSlug) {
      setError('Please enter your workspace or company name');
      return;
    }

    // Save for convenience
    localStorage.setItem('tenant_slug', cleanSlug);

    // If using Subdomain:
    // window.location.href = `https://${cleanSlug}.${window.location.host}/login`;

    // If using Route/Query param:
    navigate(`/login?tenant=${cleanSlug}`);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-purple-100 selection:text-teal-900">
      
      {/* 1. Header / Navigation Bar */}
      <header className="border-b border-slate-100 sticky top-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-200 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Multi<span className="text-teal-600">Tenant</span>
            </span>
          </Link>

          {/* Navigation Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-md shadow-teal-100 hover:shadow-lg hover:shadow-teal-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Create Workspace
            </Link>
          </div>
        </div>
      </header>

     

      {/* 3. Hero Section */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 pt-8 sm:pt-10 pb-20 text-center">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-100 bg-teal-50/80 text-teal-700 text-xs font-semibold tracking-wide uppercase mb-8 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            Multi-Tenant Enterprise Platform
          </div>

          {/* Hero Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.12]">
            The unified platform for your{' '}
            <span className="bg-gradient-to-r from-teal-600 to-teal-600 bg-clip-text text-transparent">
              entire organization.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Secure, fully isolated workspaces for every company. Access your team's private portal or register a new workspace in seconds.
          </p>

          {/* 4. Interactive Workspace Finder Box */}
          <div id="workspace-finder" className="mt-12 max-w-xl mx-auto">
            <div className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-100">
              <form onSubmit={handleWorkspaceRedirect} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={workspaceSlug}
                    onChange={(e) => {
                      setWorkspaceSlug(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter workspace name (e.g. acme)"
                    className="w-full pl-11 pr-24 py-3.5 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-sm font-medium transition-all placeholder:text-slate-400"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 select-none">
                    .saas.com
                  </span>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-teal-100 hover:shadow-lg hover:shadow-teal-200"
                >
                  <span>Launch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
            
            {error && <p className="text-rose-600 text-xs mt-2.5 text-left px-2 font-medium">{error}</p>}
            
            <p className="text-slate-500 text-xs mt-4">
              Need to create a new company account?{' '}
              <Link to="/register" className="text-teal-600 hover:text-teal-700 font-semibold underline">
                Register organization
              </Link>
            </p>
          </div>
        </section>

        {/* 5. Enterprise Features (White Cards with subtle borders) */}
        <section className="border-t border-slate-100 bg-slate-50/50 py-24">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Enterprise Multi-Tenancy by Design
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                Each organization receives an isolated workspace with strict tenant security and granular permissions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Complete Data Isolation</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Row-level tenancy and automated tenant scoping guarantee zero cross-tenant data leakage.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Granular Roles & RBAC</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Pre-configured permission tiers for SuperAdmins, Company Admins, Managers, and Employees.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Custom Subdomains</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Every company operates under its own branded workspace link with custom logos and configurations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. How It Works Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Fast Onboarding</span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                How our multi-tenant workspaces work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-sm shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Create Organization</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Set up your company profile and claim your unique workspace slug or subdomain.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-sm shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Invite Your Team</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Add employees, assign departments, and define role-based access permissions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-sm shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Collaborate Securely</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Access dashboards, projects, attendance, and documents within your private tenant space.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Clean White Footer */}
      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold text-xs">
              N
            </div>
            <span>© {new Date().getFullYear()} MultiSaaS. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 font-medium">
            <Link to="/register" className="hover:text-slate-900 transition-colors">Register Company</Link>
            <a href="#workspace-finder" className="hover:text-slate-900 transition-colors">Find Workspace</a>
            <Link to="/tenant-required" className="hover:text-slate-900 transition-colors">Tenant Help</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}