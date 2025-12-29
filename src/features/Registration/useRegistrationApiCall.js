import { useEffect, useState } from "react";
import useAuthContext from "../Auth/AuthContext/useAuthContext";
import useApiCall from "../ApiCall/useApiCall";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}`;
const apiDefinition = {
  baseURL: API_BASE_URL,
  method: "POST",
  uri: "/v1/registration",
};

export default function useRegistrationApiCall() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);
  const { request, data, response, httpStatus, error, isLoading } = useApiCall(apiDefinition);

  useEffect(() => {
    if (error) {
      setErrorMessage(response?.data?.message || "An unexpected error occurred.");
    } else {
      setErrorMessage(null);
    }

    if (httpStatus === 201) {
        navigate("/bejelentkezes", { state: { message: "Kérjük erősítsd meg e-mail címed!" } });
    }
  }, [httpStatus, navigate, data, error]);

  const register = (userData) => {
    return request(null, null, userData);
  };

  return { register, isLoading, errorMessage };
}
