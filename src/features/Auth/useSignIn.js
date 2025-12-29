import { useEffect, useState } from "react";
import useAuthContext from "./AuthContext/useAuthContext";
import useApiCall from "../ApiCall/useApiCall";

const API_BASE_URL = `${import.meta.env.VITE_BASE_API_URL}`;
const apiDefinition = {
  baseURL: API_BASE_URL,
  method: "POST",
  uri: "/v1/login",
};

export default function useSignIn() {
  const { setAuth, setUser, setUserToken } = useAuthContext();
  const { request, data, response, httpStatus, error, isLoading } = useApiCall(apiDefinition);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (error) {
      setErrorMessage(response?.data?.message || "An unexpected error occurred.");
    } else {
      setErrorMessage(null);
    }

    if (httpStatus === 201 && data?.data) {
      const { user, token } = data.data;
      setUser(user);
      setUserToken(token);
      setAuth(true);
    }
  }, [httpStatus, setUser, setUserToken, setAuth, data, error]);

  const signIn = (userData) => {
    return request(null, null, userData);
  };

  return { signIn, isLoading, errorMessage };
}
