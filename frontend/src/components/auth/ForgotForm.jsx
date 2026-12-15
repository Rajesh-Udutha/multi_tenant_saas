import Label from "../form/Label";
import Button from "../form/ui/Button";
import Input from "../form/input/InputField";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { forgot_password } from "../../services/authService";

export default function ForgotForm() {
    const [formData, setFormData] = useState({
        email: ''
    })

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [successData, setSuccessData] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        let error = {};
        if (!formData.email.trim()) {
            error.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            error.email = 'Please enter valid email address.';
        }
        if (Object.keys(error).length > 0) {
            setErrors(error);
            return;
        }

        setErrors({});
        setLoading(true);
        setSuccessData('');

        try {
            const response = await forgot_password(formData);
            setSuccessData(response.message);
            console.log("Validated Email Successfull:", response);
        } catch (error) {
            if (error.response?.status === 422) {
                error.email = error.response.data.message || {};
                setErrors(error);
            } else {
                error.email = error.response?.data?.message || 'Something went wrong.';
                setErrors(error);
            }
        } finally {
            setLoading(false);
            setTimeout(() => {
                setSuccessData('')
            }, 5000);
        }




    }

    return (
        <div className=" min-h-screen flex flex-1 flex-col">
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
                            Forgot Password
                        </h1>
                        {successData && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">

                                <p className="text-sm mt-1">{successData}</p>

                            </div>
                        )}
                    </div>
                    <div>
                        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg  space-y-4">
                            <div className="space-y-6">
                                <div>
                                    <Label htmlFor="email">
                                        Email <span className="text-error-500">*</span>{" "}
                                    </Label>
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


                                <div>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full" size="sm"
                                    >
                                        {loading ? 'Getting Reset Link...' : 'Get Reset Link'}
                                    </Button>
                                </div>
                            </div>
                        </form>
                        <div className="mt-5">
                            <p className="text-center text-sm font-normal text-gray-700 sm:text-start dark:text-gray-400">
                                Already have an account ?{" "}
                                <Link
                                    to="/login"
                                    className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                                >
                                    Login
                                </Link>
                            </p>
                        </div>

                    </div>
                </div>
                <div></div>
            </div>
        </div>
    )
}