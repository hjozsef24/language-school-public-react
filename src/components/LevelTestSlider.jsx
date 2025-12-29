import { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useSearchParams } from "react-router-dom";

export default function LevelTestSlider({
  data,
  onSubmit,
  userEmail = "",
  language = null,
  isLoading = false,
}) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [formErrors, setFormErrors] = useState([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState(userEmail);
  const sliderRef = useRef(null);
  const [searchParams] = useSearchParams();
  const { testName: title, testDescription: description } = data;

  const name = searchParams.get("name");

  const totalSlides =
    data.questions.length +
    (title || description ? 1 : 0) +
    (userEmail ? 0 : 1);

  const handleAnswerSelect = (questionId, answerId) => {
    setSelectedAnswers((prevState) => ({
      ...prevState,
      [questionId]: answerId,
    }));
  };

  const validateAnswers = (currentSlideIndex) => {
    const errors = [];

    const adjustedIndex =
      title || description ? currentSlideIndex - 1 : currentSlideIndex;

    const lastQuestionIndex = data.questions.length - 1;
    const isEmailSlide = !userEmail && adjustedIndex === lastQuestionIndex + 1;

    if (adjustedIndex >= 0 && adjustedIndex <= lastQuestionIndex) {
      const currentQuestion = data.questions[adjustedIndex];
      if (!selectedAnswers[currentQuestion.id]) {
        errors.push("Kérjük válassz a felsoroltak közül!");
      }
    } else if (isEmailSlide) {
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.push("Kérjük add meg az e-mail címed!");
      }
    }

    setFormErrors(errors);

    if (errors.length === 0 && sliderRef.current) {
      if (isEmailSlide) {
        handleSubmit();
      } else if (adjustedIndex === lastQuestionIndex) {
        if (!userEmail) {
          sliderRef.current.slickNext();
        } else {
          handleSubmit();
        }
      } else {
        sliderRef.current.slickNext();
      }
    }
  };

  const handleSubmit = () => {
    const submittedData = {
      email,
      name: name || "",
      levelTestId: data.id,
      language: language,
      answers: data.questions.map((question) => ({
        questionId: question.id,
        selectedAnswer: selectedAnswers[question.id],
        correctAnswer: question.answers.find((answer) => answer.isCorrect)?.id,
        level: question.level,
      })),
    };

    onSubmit(submittedData);
    setIsSubmitted(true);
  };

  const settings = {
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    touchMove: false,
    arrows: false,
    ref: sliderRef,
    beforeChange: (oldIndex, newIndex) => {
      setCurrentSlideIndex(newIndex);
    },
  };

  if (isSubmitted && !userEmail) {
    return (
      <div>
        <h4 className="text-center">Köszönjük a kitöltést!</h4>
        <p className="text-center mt-2">Nézd meg az e-mailjeidet az eredményekért és a regisztráció folytatásáért.</p>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        type="hidden"
        name="level_test_id"
        id="level_test_id"
        value={data.id}
      />
      <input type="hidden" name="language" id="language" value={language} />

      <p className="question-counter">
        <strong>{`${currentSlideIndex + 1} / ${totalSlides}`}</strong>
      </p>

      <Slider {...settings}>
        {title || description ? (
          <div key={"intro"}>
            <div className="mb-3 card__test">
              {title && <h3 className="card__test__title">{title}</h3>}
              {description && <p className="card__test__text">{description}</p>}
            </div>
          </div>
        ) : null}

        {data.questions.map((question) => (
          <div key={question.id}>
            <div className="card__test">
              <h5 className="card__test__title">{question.questionText}</h5>
              <div className="card__test__body">
                {question.answers.map((answer) => (
                  <div
                    key={answer.id}
                    className={`${
                      showCorrectAnswers &&
                      answer.id === question.correctAnswerId
                        ? "text-success"
                        : ""
                    }`}
                  >
                    <div className="input-group input-group--radio">
                      <label
                        htmlFor={`answer-${answer.id}`}
                        className="form-check-label"
                      >
                        {answer.answerText}
                        {showCorrectAnswers &&
                          answer.id === question.correctAnswerId && (
                            <span className="badge bg-success ms-2">
                              Correct
                            </span>
                          )}
                        <input
                          type="radio"
                          id={`answer-${answer.id}`}
                          name={`question-${question.id}`}
                          className="custom-radio"
                          value={answer.id}
                          checked={selectedAnswers[question.id] === answer.id}
                          onChange={() =>
                            handleAnswerSelect(question.id, answer.id)
                          }
                          disabled={showCorrectAnswers}
                        />

                        <span className="checkmark"></span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {!userEmail && (
          <div>
            <div className="card__test mb-3">
              <div className="input-group">
                <label htmlFor="email">E-mail cím</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                  placeholder="E-mail cím"
                  required
                />
              </div>
            </div>
          </div>
        )}
      </Slider>

      <div className="error-messages">
        {formErrors.map((error, index) => (
          <p key={index} className="alert alert--error">
            {error}
          </p>
        ))}
      </div>

      <button
        className="btn btn--primary mt-3"
        type="button"
        disabled={isLoading}
        onClick={() => {
          validateAnswers(currentSlideIndex);
        }}
      >
        {isLoading ? (
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">KÜLDÉS...</span>
          </div>
        ) : currentSlideIndex + 1 === totalSlides ? (
          "KÜLDÉS"
        ) : (
          "KÖVETKEZŐ"
        )}
      </button>
    </form>
  );
}
