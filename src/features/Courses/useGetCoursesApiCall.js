import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/courses`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/:userId',
};

const useGetCoursesApiCall = (userToken, userId) => {
    const {
        request,
        error,
        data: responseData
    } = useApiCall(apiDefinition, userToken);

    useEffect(() => {
        request({ userId }, null, null);
    }, []);

    const courses = responseData?.data || [];

    return { courses, error };
};
export default useGetCoursesApiCall;
