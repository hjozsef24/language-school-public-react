import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";
import useGetCourseWithCurriculaApiCall from "../../features/Courses/useGetCourseWithCurriculaApiCall";
import usePageDefaults from "../../features/Page/usePageDefaults";
import useSubmitLevelTestApiCall from "../../features/LevelTest/useSubmitLevelTestApiCall";
import useGetLevelTestResultApiCall from "../../features/LevelTest/useGetLevelTestResultApiCall";

const pageSettings = {
    localisationModule: "CourseLearn",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useCourseLearnPage = () => {
    const { id } = useParams();
    const { userToken, user } = useAuthContext();
    const { pageTitle, _t } = usePageDefaults(pageSettings);
    const [isResultsFetched, setIsResultsFetched] = useState(false);

    const {
        submitLevelTest,
        isLoading: isSubmitting,
        submitError,
        userScoreId,
        levelTestId,
    } = useSubmitLevelTestApiCall();

    const {
        result: testResult,
        isLoading: isFetchingResult,
        error: resultError,
    } = useGetLevelTestResultApiCall(userToken, levelTestId, userScoreId);

    const { 
        course, 
        isLoading: isFetchingCourse, 
        error: courseError 
    } = useGetCourseWithCurriculaApiCall(userToken, id, user.id);

    useEffect(() => {
        if (levelTestId && userScoreId && !isFetchingResult) {
            setIsResultsFetched(true);
        }
    }, [levelTestId, userScoreId, isFetchingResult]);

    const isLoading = isFetchingCourse || isFetchingResult;

    return {
        pageTitle,
        _t,
        course,
        testResult: isResultsFetched ? testResult : null,
        isLoading,
        isSubmitting,
        error: submitError || resultError || courseError,
        submitLevelTest,
        setIsResultsFetched
    };
};

export default useCourseLearnPage;
