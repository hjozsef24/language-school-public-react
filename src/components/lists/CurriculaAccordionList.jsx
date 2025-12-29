import { useState } from "react";

export default function CurriculaAccordionList({
  curricula,
  onVideoSelect,
  onLevelTestSelect,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!curricula || curricula.length === 0) return null;

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  console.log(curricula)

  return (
    <div className="accordion__wrapper">
      {Object.values(curricula).map((curriculum, i) => {
        const { title, youtube_videos, attached_pdfs, vocabulary_files, level_test } = curriculum;
        const isOpen = openIndex === i;

        return (
          <div className={`accordion ${isOpen ? "is-open" : ""}`} key={i}>
            <div
              className="accordion__header"
              onClick={() => toggleAccordion(i)}
            >
              <p>{title}</p>
              <div
                className={`accordion__header__indicator ${isOpen ? "is-open" : ""
                  }`}
              >
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="accordion__body">
              <div className="accordion__body__inner">
                {youtube_videos?.length > 0 && (
                  <div>
                    <p className="accordion__body__title">Tananyag</p>
                    <div className="accordion__body__link__wrapper">
                      {youtube_videos.map((yt, idx) => (
                        <p
                          key={idx}
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            window.scrollTo({ top: 0, behavior: "smooth" });
                            onVideoSelect(yt);
                          }}
                          className="accordion__body__link"
                        >
                          {yt.title}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {attached_pdfs?.length > 0 && (
                  <div>
                    <p className="accordion__body__title">Csatolmányok</p>
                    <div className="accordion__body__link__wrapper">
                      {attached_pdfs.map((pdf, idx) => (
                        <a
                          href={pdf.url}
                          key={idx}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="accordion__body__link"
                        >
                          {pdf.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                {vocabulary_files?.length > 0 && (
                  <div>
                    <p className="accordion__body__title">Szószedetek</p>
                    <div className="accordion__body__link__wrapper">
                      {vocabulary_files.map((pdf, idx) => (
                        <a
                          href={pdf.url}
                          key={idx}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="accordion__body__link"
                        >
                          {pdf.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {level_test && (
                  <div>
                    <p className="accordion__body__title">Szintfelmérő teszt</p>
                    <div className="accordion__body__link__wrapper">
                      <p
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                          onLevelTestSelect(level_test);
                        }}
                        className="accordion__body__link"
                      >
                        {level_test.testName}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
