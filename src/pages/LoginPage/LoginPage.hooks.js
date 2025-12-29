import useSignIn from "../../features/Auth/useSignIn";
import usePageDefaults from "../../features/Page/usePageDefaults";

const pageSettings = {
  localisationModule: "LoginPage",
  pageTitleStringKey: "pageTitle",
};

const useLoginPage = () => {
  const { signIn, isLoading, errorMessage } = useSignIn();
  const { auth, pageTitle, _t } = usePageDefaults(pageSettings);

  return {
    auth,
    pageTitle,
    _t,
    signIn,
    isLoading,
    errorMessage
  };
};

export default useLoginPage;
