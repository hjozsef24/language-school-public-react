import { useEffect, useState } from "react";
import useAuthContext from "../Auth/AuthContext/useAuthContext";
import useApiCall from "../ApiCall/useApiCall";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}`;
const apiDefinition = {
    baseURL: API_BASE_URL,
    method: "POST",
    uri: "/v1/verify-user",
};

export default function useVerifyUserApiCall({ email, token }) {
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState(null);
    const { setAuth, setUser, setUserToken } = useAuthContext();
    const { request, data, response, httpStatus, error, isLoading } = useApiCall(apiDefinition);

    useEffect(() => {
        request(null, null, { email, token });
    }, [request, email, token]);

    useEffect(() => {
        if (error) {
            setErrorMessage(response?.data?.message || "An unexpected error occurred.");
        } else {
            setErrorMessage(null);
        }

        navigate("/bejelentkezes", {
            state: {
                from: location.pathname,
                message: "Be kell jelentkezned a folytatáshoz.",
            },
        });

    }, [error, response, httpStatus, navigate]);

    return { isLoading, errorMessage };
}