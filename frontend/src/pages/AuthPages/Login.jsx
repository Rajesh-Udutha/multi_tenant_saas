import LoginForm from "../../components/auth/LoginForm";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";

export default function Login() {
    return (
        <>
            <PageMeta />
                <AuthLayout>
                    <LoginForm />
                </AuthLayout>
            

        </>
    )

}