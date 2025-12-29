import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/settings`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/languages',
};

const useGetLanguagesApiCall = () => {
    const {
        request,
        isLoading,
        error,
        data: responseData
    } = useApiCall(apiDefinition);

    useEffect(() => {
        request();
    }, []);

    const languages = responseData?.data || [];

    return { languages, isLoading, error };
};
export default useGetLanguagesApiCall;
