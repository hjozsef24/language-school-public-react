import { useNavigate, useSearchParams } from "react-router-dom";
import usePageDefaults from "../../features/Page/usePageDefaults";
import useResetPasswordApiCall from "../../features/PasswordReset/useResetPasswordApiCall";
import { useEffect } from "react";

const pageSettings = {
    localisationModule: "ResetPasswordPage",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useResetPasswordPage = () => {
    const { pageTitle, _t } = usePageDefaults(pageSettings);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");
    const email = searchParams.get("email");

    useEffect(() => {
        if (!token) navigate("/")
    }, [token])

    const { resetRequest, isLoading, error, httpStatus } = useResetPasswordApiCall();

    const handleResetPassword = (values) => {
        const { password, password_confirmation } = values;
        resetRequest({ email, token, password, password_confirmation });
    };

    return {
        token,
        email,
        handleResetPassword,
        isLoading,
        error,
        httpStatus,
        pageTitle
    };
};

export default useResetPasswordPage;
