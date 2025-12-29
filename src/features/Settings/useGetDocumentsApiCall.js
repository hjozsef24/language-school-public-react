import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/settings`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: "/impressum_documents",
};

const useGetDocumentsApiCall = () => {
    const {
        isLoading,
        error,
        data,
        request
    } = useApiCall(apiDefinition);

    useEffect(() => {
        request();
    }, []);

    const documents = data?.data || [];

    return { isLoading, error, documents };
};

export default useGetDocumentsApiCall;
