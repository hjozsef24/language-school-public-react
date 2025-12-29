import useDeleteProfileDataApiCall from "../../features/Profile/useDeleteProfileDataApiCall";
import useGetProfileDataApiCall from "../../features/Profile/useGetProfileDataApiCall";
import useUpdateProfileDataApiCall from "../../features/Profile/useUpdateProfileDataApiCall";
import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";
import useGetLevelTestResultApiCall from "../../features/LevelTest/useGetLevelTestResultApiCall";
import { useState } from "react";

const pageSettings = {
    localisationModule: "LevelTestPage",
    pageTitleStringKey: "pageTitle",
    pageTitleParams: {},
};

const useProfilePage = () => {
  const { user, userToken, resetAuth } = useAuthContext();
  const [selectedTest, setSelectedTest] = useState(null);

  const { profileData, isLoading: isFetching, error: fetchError, refetch } = useGetProfileDataApiCall(user.id, userToken);
  const { updateProfile, isLoading: isUpdating, error: updateError } = useUpdateProfileDataApiCall(userToken, refetch);
  const { deleteProfile, isLoading: isDeleting, error: deleteError } = useDeleteProfileDataApiCall(user.id, userToken, resetAuth);

  const levelTestId = selectedTest?.level_test_id || null;
  const userScoreId = selectedTest?.user_score_id || null;

  const {
    result: testResult,
    isLoading: isFetchingResult,
    error: resultError,
  } = useGetLevelTestResultApiCall(userToken, levelTestId, userScoreId);

  const isLoading = isFetching || isUpdating || isDeleting;
  const error = fetchError || updateError || deleteError || resultError;

  return {
    profileData,
    updateProfile,
    deleteProfile,
    isLoading,
    isFetchingResult,
    error,
    selectedTest,
    setSelectedTest,
    testResult,
  };
};
export default useProfilePage;
