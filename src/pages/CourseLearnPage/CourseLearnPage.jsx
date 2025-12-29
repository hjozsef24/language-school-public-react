import GeneralModal from "../../components/GeneralModal";
import LevelTestSlider from "../../components/LevelTestSlider";
import CurriculaAccordionList from "../../components/lists/CurriculaAccordionList";
import ScoreMeter from "../../components/ScoreMeter";
import YouTubeCustomPlayer from "../../components/YoutubeVideoPlayer";
import useAuthContext from "../../features/Auth/AuthContext/useAuthContext";
import LoadingBox from "../../features/LoadingBox/LoadingBox";
import useModalManager from "../../features/ModalManager/useModalManager";
import useCourseLearnPage from "./CourseLearnPage.hooks";
import { useState } from "react";

export default function CourseLearnPage() {
  const {
    course,
    submitLevelTest,
    testResult,
    isSubmitting,
    setIsResultsFetched,
  } = useCourseLearnPage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [levelTest, setLevelTest] = useState(null);

  const isCourseLoading = Array.isArray(course);
  const courseDetails = course ? course.course : null;

  const { user } = useAuthContext();
  const { ModalManager, show } = useModalManager(document.body);

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    setLevelTest(null);
    setIsResultsFetched(false);
  };

  const handleLevelTestSelect = (levelTest) => {
    setLevelTest(levelTest);
    setSelectedVideo(null);
    setIsResultsFetched(false);
  };

  return (
    <section className="section__course-learn">
      <LoadingBox loading={isCourseLoading} wrapperClass="loader__wrapper">
        <div className="container">
          <div className="row">
            <div className="col-xl-7 col-12">
              {testResult ? (
                <div>
                  <h2>Szint teljesítve</h2>
                  <ScoreMeter value={testResult.score} className="my-5" />
                  <button
                    onClick={show}
                    className="btn btn--primary score-meter-show-more"
                  >
                    RÉSZLETEK
                  </button>
                </div>
              ) : selectedVideo ? (
                <YouTubeCustomPlayer
                  videoUrl={selectedVideo.url}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
              ) : levelTest ? (
                <LevelTestSlider
                  isLoading={isSubmitting}
                  data={levelTest}
                  userEmail={user.email}
                  onSubmit={submitLevelTest}
                />
              ) : courseDetails ? (
                <div className="course-details__wrapper">
                  {courseDetails.thumbnail && (
                    <div className="course-details__image__wrapper">
                      <img
                        src={`${import.meta.env.VITE_BASE_URL}/storage/${
                          courseDetails.thumbnail
                        }`}
                        alt={courseDetails.title || "Card image"}
                        className="ofi-cover-center-center"
                      />
                    </div>
                  )}

                  {courseDetails.title && (
                    <h3 className="card__general__title">
                      {courseDetails.title}
                    </h3>
                  )}

                  {courseDetails.description && (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: courseDetails.description,
                      }}
                      className="wysiwyg__wrapper"
                    ></div>
                  )}
                </div>
              ) : (
                <div className="loader__wrapper">
                  <div className="loader"></div>
                </div>
              )}
            </div>

            <div className="col-xl-5 col-12">
              <h5 className="list-of-content__title">Tartalomjegyzék</h5>
              <div className="accordion__wrapper">
                <CurriculaAccordionList
                  curricula={[
                    ...(Array.isArray(course.curricula)
                      ? course.curricula
                      : []),
                    ...(course?.course?.level_test
                      ? [
                          {
                            title: "Course Test",
                            youtube_videos: [],
                            attached_pdfs: [],
                            level_test: course.course.level_test,
                          },
                        ]
                      : []),
                  ]}
                  onVideoSelect={handleVideoSelect}
                  onLevelTestSelect={handleLevelTestSelect}
                />
              </div>
            </div>
          </div>
        </div>
      </LoadingBox>

      <ModalManager>
        <GeneralModal title="Teszt eredmények" className="modal__results">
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
        </GeneralModal>
      </ModalManager>
    </section>
  );
}
