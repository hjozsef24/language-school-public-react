import { useMemo } from "react";
import AppContext from "./AppContext";
import AppContextConfig from "./AppContextConfig";

import useLocalStorage from "../LocalStorage/useLocalStorage";
import useGetDocumentsApiCall from "../Settings/useGetDocumentsApiCall";

Object.freeze(AppContextConfig);

export default function AppContextProvider({ children }) {
  const [currentLanguageKey, setCurrentLanguageKey] = useLocalStorage(
    "currentLanguageKey",
    AppContextConfig.default_language_key
  );

  const { documents } = useGetDocumentsApiCall();

  const contextValues = useMemo(
    () => ({
      currentLanguageKey,
      setCurrentLanguageKey,
      AppContextConfig,
	  documents
    }),
    [currentLanguageKey, setCurrentLanguageKey, documents]
  );

  return (
    <AppContext.Provider value={contextValues}>{children}</AppContext.Provider>
  );
}
