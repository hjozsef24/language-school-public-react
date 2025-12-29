import { useCallback, useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/password/reset`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "POST",
    uri: "",
};

const useResetPasswordApiCall = () => {
    const {
        request,
        isLoading,
        response,
        httpStatus
    } = useApiCall(apiDefinition);

    const resetRequest = useCallback(
        ({ email, token, password, password_confirmation }) => {
            const payload = { email, token, password, password_confirmation };
            return request(null, null, payload);
        },
        [request]
    );

    let error = null;
    const responseData = response?.data ? response?.data : [];

    if (httpStatus >= 400 && responseData?.message) {
        error = responseData.message;
    }

    return { resetRequest, isLoading, error, httpStatus };
};

export default useResetPasswordApiCall;
