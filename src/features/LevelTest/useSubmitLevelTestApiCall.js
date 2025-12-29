import { useCallback, useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/test`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "POST",
    uri: '',
};

const useSubmitLevelTestApiCall = () => {
    const {
        request,
        isLoading,
        error,
        data: responseData
    } = useApiCall(apiDefinition);

    const submitLevelTest = useCallback(
        (levelTestData) => {
            return request(null, null, levelTestData);
        },
        [request]
    );

    const response = responseData?.data || [];
    const { userScoreId, levelTestId } = response;

    return { submitLevelTest, isLoading, error, userScoreId, levelTestId };
};
export default useSubmitLevelTestApiCall;
