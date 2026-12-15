import Label from "../form/Label";
import Button from "../form/ui/Button";
import Input from "../form/input/InputField";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft, Eye, EyeOff } from "lucide-react";
import { validateResetFormValidation } from "../../validations/resetValidation";
import { reset_password } from "../../services/authService";

export default function ResetPasswordForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    // Extract query parameters from URL: /reset-password?token=XXX&email=YYY
    const token = searchParams.get('token') || '';
    const email = searchParams.get('email') || '';

    const [formData, setFormData] = useState({
        email: email,
        token: token,
        password: '',
        password_confirmation: '',
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateResetFormValidation(formData);

        if (Object.keys(validationErrors).length > 0) {
            setError(validationErrors);
            return;
        }
        setLoading(true);
        setError('');
        setMessage('');

        try {
            // Send to Laravel API endpoint for resetting password
            const res = await reset_password(formData);
            setMessage(res.data?.message || 'Password reset successfully!');

            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen  flex flex-1 flex-col">
            <div className="mx-auto w-full max-w-md pt-10">
                <Link
                    to="/"
                    className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                ><ChevronLeft className="h-5 w-5 text-gray-500" />

                    Back to Home
                </Link>
            </div>
            <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
                <div>
                    <div className="mb-5 sm:mb-8">
                        <h1 className="mb-2 text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">
                            Reset Password
                        </h1>
                        {message && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                                {message}
                            </div>
                        )}
                    </div>
                    <div>
                        <form onSubmit={handleSubmit} >
                            <div className="space-y-6">

                                <div>
                                    <Label>
                                        New Password <span className="text-error-500">*</span>{" "}
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}

                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                            placeholder="********"
                                            name='password'
                                            id="password"
                                        />
                                        {error.password && <p className="text-sm text-red-600">{error.password}</p>}

                                        <span
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-e-4 top-1/2 z-30 -translate-y-1/2 cursor-pointer"
                                        >
                                            {showPassword ? (
                                                <Eye className="size-5 fill-gray-500 dark:fill-gray-400" />
                                            ) : (
                                                <EyeOff className="size-5 fill-gray-500 dark:fill-gray-400" />
                                            )}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <Label>
                                        Confirm Password <span className="text-error-500">*</span>{" "}
                                    </Label>
                                    <div className="relative">
                                        <Input
                                           type={showConfirmPassword ? "text" : "password"}

                                            value={formData.password_confirmation}
                                            onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                                            className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                            placeholder="********"
                                            name='password_confirmation'
                                            id="password_confirmation"
                                        />
                                        {error.password_confirmation && <p className="text-sm text-red-600">{error.password_confirmation}</p>}

                                        <span
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-e-4 top-1/2 z-30 -translate-y-1/2 cursor-pointer"
                                        >
                                            {showConfirmPassword ? (
                                                <Eye className="size-5 fill-gray-500 dark:fill-gray-400" />
                                            ) : (
                                                <EyeOff className="size-5 fill-gray-500 dark:fill-gray-400" />
                                            )}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full" size="sm"
                                    >
                                        {loading ? 'Resetting Password...' : 'Reset Password'}
                                    </Button>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
                <div></div>
            </div>
        </div>
    );
}