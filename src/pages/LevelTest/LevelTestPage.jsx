import { useState } from "react";
import LevelTestSlider from "../../components/LevelTestSlider";
import useLevelTestPage from "./LevelTestPage.hooks";
import LoadingBox from "../../features/LoadingBox/LoadingBox";
import { getLanguageCode } from "../../utils/utils";
import logo from "../../assets/images/logo.svg";
import { Link, useLocation } from "react-router-dom";

const LevelTest = () => {
  const location = useLocation();
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const {
    submitLevelTest,
    levelTest,
    fetchLevelTest,
    languages,
    isLanguagesLoading,
    isSubmitting,
    auth,
  } = useLevelTestPage();

  const isDataReady = levelTest?.questions?.length > 0;

  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-8">
            <div className="level-test-page__wrapper">
              <h4 className="level-test-page__title">Szintfelmérő Teszt</h4>
              {/* {!auth && (
                <Link
                  className="btn btn--secondary"
                  to={`/bejelentkezes?redirect=${encodeURIComponent(
                    location.pathname
                  )}`}
                >
                  BEJELENTKEZÉS
                </Link>
              )} */}
              {!selectedLanguage ? (
                <>
                  <h5 className="text-center">Kérjük válasszon egy nyelvet</h5>
                  <LoadingBox
                    loading={isLanguagesLoading}
                    wrapperClass="loader__wrapper"
                  >
                    <div className="language-selector">
                      {languages.map((language) => (
                        <button
                          className="btn btn--primary"
                          key={language}
                          onClick={() => {
                            setSelectedLanguage(getLanguageCode(language));
                            fetchLevelTest(language.toLowerCase());
                          }}
                        >
                          {language}
                        </button>
                      ))}
                    </div>
                  </LoadingBox>
                </>
              ) : !isDataReady ? (
                <div className="loader__wrapper">
                  <div className="loader"></div>
                </div>
              ) : (
                <LevelTestSlider
                  isLoading={isSubmitting}
                  data={levelTest}
                  onSubmit={submitLevelTest}
                  language={selectedLanguage}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LevelTest;
