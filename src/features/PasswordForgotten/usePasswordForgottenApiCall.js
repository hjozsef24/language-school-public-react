import { useCallback, useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/password/forgot`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "POST",
    uri: "",
};

const usePasswordForgottenApiCall = (userToken) => {
    const {
        request,
        isLoading,
        response,
        error,
    } = useApiCall(apiDefinition, userToken);

    const sendResetEmail = useCallback(
        (email) => {            
            return request(null, null, email);
        },
        [request]
    );

    const responseData = response?.data ? response?.data : [];

    return { sendResetEmail, isLoading, error, responseData };
};
export default usePasswordForgottenApiCall;
