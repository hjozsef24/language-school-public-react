import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";
import useGetCoursesApiCall from "../../features/Courses/useGetCoursesApiCall";
import usePageDefaults from "../../features/Page/usePageDefaults";

const pageSettings = {
  localisationModule: "Dashboard",
  pageTitleStringKey: "pageTitle",
  pageTitleParams: {},
};

const useDashboard = () => {
  const { userToken, user } = useAuthContext();
  const { pageTitle, _t } = usePageDefaults(pageSettings);
  const { courses, error } = useGetCoursesApiCall(userToken, user.id);

  return {
    pageTitle,
    _t,
    courses,
    error
  };
};

export default useDashboard;
