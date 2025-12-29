import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/test-result`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/:testId/userScore/:userScoreId',
};

const useGetLevelTestResultApiCall = (userToken, testId, userScoreId) => {
    const {
        request,
        isLoading,
        error,
        data: responseData
    } = useApiCall(apiDefinition, userToken);

    useEffect(() => {
        if (testId && userScoreId) {
            request({ testId, userScoreId }, null, null);
        }
    }, [testId, userScoreId]);

    const result = responseData?.data || [];

    return { result, isLoading, error };
};
export default useGetLevelTestResultApiCall;
