import DataTable from "../../components/DataTable";
import LoadingBox from "../../features/LoadingBox/LoadingBox";
import useProfilePage from "./ProfilePage.hooks";
import ProfileForm from "../../components/forms/ProfileForm";
import useModalManager from "../../features/ModalManager/useModalManager";
import GeneralModal from "../../components/GeneralModal";
import { useRef } from "react";

const ProfilePage = () => {
  const {
    profileData,
    updateProfile,
    deleteProfile,
    isLoading,
    setSelectedTest,
    testResult,
    isFetchingResult,
  } = useProfilePage();

  const {
    ModalManager: DeleteModalManager,
    show: showDeleteModal,
    hide: hideDeleteModal,
  } = useModalManager(document.body);

  const { ModalManager: TestDetailsModalManager, show: showTestDetailsModal } =
    useModalManager(document.body);

  const handleDeleteConfirm = () => {
    deleteProfile();
    hideDeleteModal();
  };

  const handleOpenTestDetails = (test) => {
    setSelectedTest(test);
    showTestDetailsModal();
  };

  const levelTests = Array.isArray(profileData?.levelTests)
    ? profileData.levelTests
    : [];

  const levelTestData =
    levelTests.length > 0
      ? {
          title: "Szintfelmérő Teszt Eredmények",
          header: ["Dátum", "Teszt", "Eredmény", "Részletek"],
          body: levelTests.map((test) => {
            const { score, name, date } = test;

            return {
              date,
              name,
              score: `${score}%`,
              details: (
                <button
                  className="btn btn--small btn--primary"
                  onClick={() => handleOpenTestDetails(test)}
                >
                  Részletek
                </button>
              ),
            };
          }),
        }
      : null;

  const tableWrapperRef = useRef(null);

  return (
    <section className="section__public section__profile-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-8">
            <div className="profile-page__inner">
              <h2>Profil</h2>

              <LoadingBox loading={isLoading} wrapperClass="loader__wrapper">
                <ProfileForm
                  initialData={profileData?.user}
                  onSubmit={updateProfile}
                />
              </LoadingBox>
              
              {levelTestData && (
                <div className="mt-4" ref={tableWrapperRef}>
                  <DataTable
                    data={levelTestData}
                    pagination={true}
                    itemsPerPage={5}
                    wrapperRef={tableWrapperRef}
                  />
                </div>
              )}

              <button className="btn btn--danger" onClick={showDeleteModal}>
                PROFIL TÖRLÉSE
              </button>
            </div>
          </div>
        </div>
      </div>

      <DeleteModalManager>
        <GeneralModal title="Profil törlése" className="modal__profile-delete">
          <p>
            Biztosan törölni szeretnéd a profilodat? Ez a művelet nem
            visszavonható.
          </p>
          <div className="modal__footer">
            <button className="btn btn--danger" onClick={handleDeleteConfirm}>
              Igen, törlöm
            </button>
            <button className="btn btn--secondary" onClick={hideDeleteModal}>
              Mégsem
            </button>
          </div>
        </GeneralModal>
      </DeleteModalManager>

      <TestDetailsModalManager>
        <GeneralModal title="Teszt eredmények" className="modal__results">
          <LoadingBox loading={isFetchingResult} wrapperClass="loader__wrapper">
            {testResult && (
              <div className="test-results__wrapper">
                {testResult.questions?.map((question) => {
                  const answers = question.answers;

                  return (
                    <div key={question.id} className="test-result">
                      <p className="test-result__question">
                        {question.questionText}
                      </p>
                      <div className="test-result__answers__wrapper">
                        {answers.map((answer) => (
                          <p
                            key={answer.id}
                            className={`test-result__answer${
                              answer.isCorrect ? " is-correct" : ""
                            }${answer.isSelected ? " is-selected" : ""}`}
                          >
                            {answer.answerText}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </LoadingBox>
        </GeneralModal>
      </TestDetailsModalManager>
    </section>
  );
};

export default ProfilePage;
