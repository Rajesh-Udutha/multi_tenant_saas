import ResetPasswordForm from "../../components/auth/ResetPasswordForm";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";

export default function ChangePassword() {
    return (
        <>
            <PageMeta title="My App" description="React Frontend UI" />
                <AuthLayout>
                    <ResetPasswordForm />
                </AuthLayout>
            

        </>
    )

}