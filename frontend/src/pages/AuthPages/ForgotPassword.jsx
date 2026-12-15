import ForgotForm from "../../components/auth/ForgotForm";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";

export default function ForgotPassword() {
    return (
        <>
            <PageMeta/>
                <AuthLayout>
                    <ForgotForm />
                </AuthLayout>
            

        </>
    )

}