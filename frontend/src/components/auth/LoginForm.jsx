import Label from "../form/Label";
import Button from "../form/ui/Button";
import Input from "../form/input/InputField";
import { useState } from "react";
import { Link,  useNavigate } from "react-router-dom";
import { ChevronLeft, Eye, EyeOff } from "lucide-react";
import { login_service } from "../../services/authService";
import { validateLoginForm } from "../../validations/loginValidation";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm() {
    const {login} = useAuth()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [successData, setSuccessData] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        const validationErrors = validateLoginForm(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setLoading(true);

        try {
            const response = await login_service(formData);

            console.log('Login response:', response);
            login(response.token, response.user)


            // Successful registration - HTTP 201
            setSuccessData(response.message)
           navigate('/dashboard');	
        } catch (error) {
            if (error.response?.status === 422) {
                error.password = error.response.data.message || {};
                setErrors(error);

            } else {
                console.log(error)
                error.password = error.response?.data?.message || 'Something went wrong.';
                setErrors(error);
            }

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className=" min-h-screen  flex flex-1 flex-col">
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
                            Login
                        </h1>
                        {successData && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                                {successData}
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
                                    <Label htmlFor="password">
                                        Password <span className="text-error-500">*</span>{" "}
                                    </Label>
                                    <Input
                                        type="password"

                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="mt-1 block w-full rounded border-gray-300 p-2 border"
                                        placeholder="********"
                                        name='password'
                                        id="password"
                                    />
                                    {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}

                                </div>

                                <div>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full" size="sm"
                                    >
                                        {loading ? 'Logging...' : 'Login'}
                                    </Button>
                                </div>
                                <div className="flex items-center justify-between">

                                    <Link
                                        to="/forgot-password"
                                        className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
                <div></div>
            </div>
        </div>
    )
}
