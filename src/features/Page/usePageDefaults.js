import useAuthContext from "../Auth/AuthContext/useAuthContext";
import useLocalisation from "../Localisation/useLocalisation";
import usePageTitle from "../PageTitle/usePageTitle";

const usePageDefaults = ({
  localisationModule,
  pageTitleStringKey,
  pageTitleParams = {},
}) => {
  const { auth } = useAuthContext();
  const { _t } = useLocalisation(localisationModule);
  const { pageTitle, setPageTitle } = usePageTitle(
    _t(`${localisationModule}.${pageTitleStringKey}`, pageTitleParams)
  );
  return { auth, _t, pageTitle, setPageTitle };
};

export default usePageDefaults;
