import useGetLanguagesApiCall from "../../features/Languages/useGetLanguagesApiCall";
import useGetLevelsApiCall from "../../features/Levels/useGetLevelsApiCall";
import usePageDefaults from "../../features/Page/usePageDefaults";
import useRegistrationApiCall from "../../features/Registration/useRegistrationApiCall";

const pageSettings = {
    localisationModule: "RegistrationPage",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useRegistrationPage = () => {
    const { auth, pageTitle, _t } = usePageDefaults(pageSettings);
    const { languages } = useGetLanguagesApiCall();
    const { levels } = useGetLevelsApiCall();
    const { register, isLoading, errorMessage } = useRegistrationApiCall();

    return {
        // pageTitle,
        // _t,
        auth,
        register,
        isLoading,
        errorMessage,
        languages,
        levels
    };
};

export default useRegistrationPage;
