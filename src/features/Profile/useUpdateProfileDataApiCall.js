import { useCallback, useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/profile`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "POST",
    uri: '/:userId',
};

const useUpdateProfileDataApiCall = (userToken, onUpdateSuccess) => {
    const {
        request,
        isLoading,
        error,
        response
    } = useApiCall(apiDefinition, userToken);

    const updateProfile = useCallback(
        (userId, profileData) => {
            return request({ userId }, null, profileData);
        },
        [request]
    );

    useEffect(() => {
        if (response?.status === 200) {
            onUpdateSuccess();
        }
    }, [response]);

    return { updateProfile, isLoading, error };
};
export default useUpdateProfileDataApiCall;
