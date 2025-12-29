import AppContextProvider from "./features/AppContext/AppContextProvider";
import AuthContextProvider from "./features/Auth/AuthContext/AuthContextProvider";

export default function ContextProviders({ children }) {
  return (
    <AppContextProvider>
      <AuthContextProvider>
        {children}
      </AuthContextProvider>
    </AppContextProvider>
  );
}
