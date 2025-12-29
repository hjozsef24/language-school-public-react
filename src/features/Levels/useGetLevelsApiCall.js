import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/settings`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/levels',
};

const useGetLevelsApiCall = () => {
    const {
        request,
        isLoading,
        error,
        data: responseData
    } = useApiCall(apiDefinition);

    useEffect(() => {
        request();
    }, []);

    const levels = responseData?.data || [];

    return { levels, isLoading, error };
};
export default useGetLevelsApiCall;
