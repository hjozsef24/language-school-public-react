import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/profile`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "DELETE",
    uri: '/:userId',
};

const useDeleteProfileDataApiCall = (userId, userToken, resetAuth) => {
    const navigate = useNavigate();
    const {
        request,
        isLoading,
        error,
        response
    } = useApiCall(apiDefinition, userToken);

    const deleteProfile = () => request({ userId }, null, null);

    useEffect(() => {
        if (response?.status === 200) {
            resetAuth(true);
            navigate('/');
        }
    }, [response]);

    return { deleteProfile, isLoading, error };
};

export default useDeleteProfileDataApiCall;
