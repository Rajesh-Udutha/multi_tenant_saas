import RegisterForm from "../../components/auth/RegisterForm";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";

export default function Register() {
    return (
        <>
            <PageMeta />
                <AuthLayout>
                    <RegisterForm />
                </AuthLayout>
            

        </>
    )

}