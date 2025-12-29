import { useCallback } from "react";
import useAuthContext from "./AuthContext/useAuthContext";
import useApiCall from "../ApiCall/useApiCall";

const apiDefinition = {
  baseURL: `${import.meta.env.VITE_BASE_API_URL}`,
  uri: "/v1/logout",
  method: "POST",
};

export default function useSignOut() {
  const { resetAuth, userToken } = useAuthContext();
  const { request, error, isLoading } = useApiCall(apiDefinition, userToken);

  const signOut = useCallback(async () => {
    try {
      await request({ token: userToken });
      resetAuth(false);
      return { success: true };
    } catch (err) {
      return { success: false, error: err };
    }
  }, [request, userToken, resetAuth]);

  return {
    signOut,
    error,
    isLoading,
  };
}

