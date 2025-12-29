import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";
import usePasswordForgottenApiCall from "../../features/PasswordForgotten/usePasswordForgottenApiCall";
import usePageDefaults from "../../features/Page/usePageDefaults";

const pageSettings = {
    localisationModule: "ForgottenPasswordPage",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useForgottenPasswordPage = () => {
    const { userToken } = useAuthContext();
    const { pageTitle, _t } = usePageDefaults(pageSettings);
    const { sendResetEmail, isLoading, responseData } = usePasswordForgottenApiCall(userToken);

    return {
        pageTitle,
        // _t,
        sendResetEmail,
        isLoading,
        responseData
    };
};

export default useForgottenPasswordPage;
