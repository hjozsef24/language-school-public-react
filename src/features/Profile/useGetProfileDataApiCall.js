import { useCallback, useEffect, useMemo } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/profile`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: `/:userId`,
};

const useGetProfileDataApiCall = (userId, userToken) => {
    const {
        request,
        isLoading,
        error,
        data
    } = useApiCall(apiDefinition, userToken);

    const getProfileData = useCallback((userId) => {
        return request({ userId }, null, null);
    }, [request]);

    const refetch = useCallback(() => {
        getProfileData(userId);
    }, [getProfileData]);

    useEffect(() => {
        getProfileData(userId);
    }, [getProfileData]);

    const profileData = useMemo(() => data?.data || [], [data]);

    return { profileData, isLoading, error, refetch };
};
export default useGetProfileDataApiCall;
