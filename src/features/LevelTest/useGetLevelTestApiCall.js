import { useCallback } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/test`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/:language',
};

const useGetLevelTestApiCall = () => {
    const {
        request,
        isLoading,
        error,
        data: responseData
    } = useApiCall(apiDefinition);

    const fetchLevelTest = useCallback(
        (language) => request({ language }, null, null),
        [request]
    );

    const levelTest = responseData?.data || [];

    return { levelTest, isLoading, error, fetchLevelTest };
};
export default useGetLevelTestApiCall;
