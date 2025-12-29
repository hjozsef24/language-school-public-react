
import useSubmitLevelTestApiCall from "../../features/LevelTest/useSubmitLevelTestApiCall";
import useGetLevelTestApiCall from "../../features/LevelTest/useGetLevelTestApiCall";
import useGetLanguagesApiCall from "../../features/Languages/useGetLanguagesApiCall";
import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";

const pageSettings = {
    localisationModule: "LevelTestPage",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useLevelTestPage = () => {
    const { auth } = useAuthContext();
    const { languages, isLoading: isLanguagesLoading } = useGetLanguagesApiCall();
    const { levelTest, isLoading: isFetching, fetchError, fetchLevelTest } = useGetLevelTestApiCall();
    const { submitLevelTest, isLoading: isSubmitting, submitError } = useSubmitLevelTestApiCall();

    const isLoading = isFetching;
    const error = fetchError || submitError

    return {
        levelTest,
        submitLevelTest,
        isLoading,
        isSubmitting,
        error,
        fetchLevelTest,
        languages,
        isLanguagesLoading,
        auth
    };
};

export default useLevelTestPage;
