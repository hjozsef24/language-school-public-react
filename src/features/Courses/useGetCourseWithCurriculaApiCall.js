import { useEffect } from "react";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}/v1/courses`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "GET",
    uri: '/:courseId/user/:userId',
};

const useGetCourseApiCall = (userToken, courseId, userId) => {
    const {
        request,
        error,
        data: responseData
    } = useApiCall(apiDefinition, userToken);

    useEffect(() => {
        if (courseId && userId) {
            request({ courseId, userId }, null, null);
        }
    }, [courseId, userId]);

    const course = responseData?.data || [];

    return { course, error };
};

export default useGetCourseApiCall;
