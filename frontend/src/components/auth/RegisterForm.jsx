import Label from "../form/Label";
import Button from "../form/ui/Button";
import Input from "../form/input/InputField";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { validateCompanyRegistrationForm } from "../../validations/companyRegistrationValidation";
import { register } from "../../services/authService";

const initialState = {
    company_name: '',
    subdomain: '',
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false
}

export default function RegisterForm() {

    const [formData, setFormData] = useState(initialState)

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [successData, setSuccessData] = useState('')
    const [generalError, setGeneralError] = useState('')


    useEffect(()=>{
        if(!successData) return;

        const timer = setTimeout(()=>{
            setSuccessData('');
        }, 5000)
    }, [successData]);

    

    const handleCompanyNameChange = (e) => {
        const name = e.target.value;
        const generatedSubDomain = name.toLowerCase().trim().replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');

        setFormData((prev) => ({
            ...prev,
            company_name: name,
            subdomain: generatedSubDomain
        }))
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateCompanyRegistrationForm(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setGeneralError('');
        setSuccessData('');
        setLoading(true);

        try {
            const response = await register(formData);

            console.log('Registration response:', response);

            // Successful registration - HTTP 201
                setSuccessData({
                    message: response.message,
                    loginUrl: response.login_url,
                });
          
            setFormData(initialState)

        } catch (err) {

            console.error('Registration error:', err);

            // Laravel validation error - HTTP 422
            if (err.response?.status === 422) {

                const backendErrors = err.response.data?.errors || {};

                const formattedErrors = {};

                Object.keys(backendErrors).forEach((key) => {
                    formattedErrors[key] = backendErrors[key][0];
                });

                setErrors(formattedErrors);

                return;
            }

            // Laravel backend/database/runtime error - HTTP 500
            if (err.response?.status === 500) {

                setGeneralError(
                    err.response.data?.message ||
                    'Unable to create workspace. Please try again.'
                );

                return;
            }

            // Server unreachable / network error
            if (!err.response) {

                setGeneralError(
                    'Unable to connect to the server. Please try again.'
                );

                return;
            }

            // Any other HTTP error
            setGeneralError(
                err.response.data?.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen  no-scrollbar flex w-full flex-1 flex-col  lg:w-1/2">
            <div className="mx-auto mb-5 w-full max-w-md sm:pt-10">
                <Link
                    to="/"
                    className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                ><ChevronLeft className="h-5 w-5 text-gray-500" />

                    Back to Home
                </Link>
            </div>
            <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
                <div>
                    <div className="mb-5 sm:mb-3">
                        <h1 className="mb-2 text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">
                            Create Your Workspace
                        </h1>

                    </div>

                    {successData && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                           
                            <p className="text-sm mt-1">{successData.message}</p>

                        </div>
                    )}
                    {/* 2. GENERAL ERROR BANNER */}
                    {generalError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                            ⚠️ {generalError}
                        </div>
                    )}

                    <div>
                        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg  space-y-4">
                            {/* Company Name */}
                            <div>
                                <Label htmlFor="company_name" className="block text-sm font-medium text-gray-700">Company Name<span className="text-error-500">*</span></Label>
                                <Input
                                    type="text"
                                    value={formData.company_name}
                                    onChange={handleCompanyNameChange}
                                    placeholder="Acme Corporation"
                                    className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                    name="company_name"
                                    id="company_name"
                                />
                                {errors.company_name && <p className="text-sm text-red-600">{errors.company_name}</p>}
                            </div>
                            {/* Subdomain with URL suffix */}
                            <div>
                                <Label htmlFor="subdomain" className="block text-sm font-medium text-gray-700">Workspace URL<span className="text-error-500">*</span></Label>
                                <div className="mt-1 flex rounded border border-gray-300 overflow-hidden">
                                    <input
                                        type="text"

                                        value={formData.subdomain}
                                        onChange={(e) => setFormData({ ...formData, subdomain: e.target.value.toLowerCase() })}
                                        placeholder="acme"
                                        className="flex-1 p-2 outline-none"
                                        name="subdomain"
                                        id="subdomain"
                                    />
                                    <span className="bg-gray-100 text-gray-500 px-3 py-2 text-sm flex items-center border-l">
                                        .localhost:5173
                                    </span>
                                </div>
                                {errors.subdomain && <p className="text-sm text-red-600">{errors.subdomain}</p>}
                            </div>
                            {/* Owner Full Name */}
                            <div>
                                <Label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Full Name<span className="text-error-500">*</span></Label>
                                <Input
                                    type="text"

                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Jane Doe"
                                    className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                    id="name"
                                    name="name"
                                />
                                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                            </div>
                            {/* Owner Email */}
                            <div>
                                <Label htmlFor="email" className="block text-sm font-medium text-gray-700">Work Email<span className="text-error-500">*</span></Label>
                                <Input
                                    type="email"

                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="jane@acme.com"
                                    className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                    name="email"
                                    id="email"
                                />
                                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                            </div>
                            {/* Password & Confirmation */}
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <Label htmlFor="password" className="block text-sm font-medium text-gray-700">Password<span className="text-error-500">*</span></Label>
                                    <Input
                                        type="password"

                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                        placeholder="********"
                                        name='password'
                                        id="password"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">Confirm<span className="text-error-500">*</span></Label>
                                    <Input
                                        type="password"

                                        value={formData.password_confirmation}
                                        onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                                        className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                        placeholder="********"
                                        name="password_confirmation"
                                        id="password_confirmation"
                                    />
                                </div>
                            </div>
                            {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                            {/* Terms & Conditions */}
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="terms"

                                    checked={formData.terms}
                                    onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                                    className="mr-2"
                                />
                                <Label htmlFor="terms" className="text-sm text-gray-600 mb-0">
                                    I agree to the <a href="/terms" className="text-blue-600 underline">Terms</a> & <a href="/privacy" className="text-blue-600 underline">Privacy Policy</a>
                                </Label>

                            </div>
                            {errors.terms && <p className="text-sm text-red-600">{errors.terms}</p>}

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full" size="sm"
                            >
                                {loading ? 'Creating Workspace...' : 'Create Workspace'}
                            </Button>
                        </form>

                    </div>
                </div>
            </div>

        </div>
    )
}