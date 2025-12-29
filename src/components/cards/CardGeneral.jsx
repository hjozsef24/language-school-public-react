import { Link } from "react-router-dom";

export default function CardGeneral({ image, title, description, button }) {
  const isHTML = (str) => /<\/?[a-z][\s\S]*>/i.test(str);

  return (
    <div className="card__general">
      {image && (
        <div className="card__general__image__wrapper">
          <img
            src={image}
            alt={title || "Card image"}
            className="ofi-cover-center-center"
          />
        </div>
      )}

      <div className="card__general__text__wrapper">
        {title && <h4 className="card__general__title">{title}</h4>}
        
        {description &&
          (isHTML(description) ? (
            <div
              className="card__general__text"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          ) : (
            <p className="card__general__text">{description}</p>
          ))}

        {button?.link && button?.title && (
          <div className="card__general__cta__wrapper">
            <Link className="btn btn--primary" to={button.link}>
              {button.title}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
