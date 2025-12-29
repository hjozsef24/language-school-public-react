import { Link } from "react-router-dom";
import logo from "../assets/images/logo.svg";

export default function PageNotFoundPage() {
  return (
      <section className="page--not-found section__not-found">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="not-found__inner">
                <h1 className="not-found__title">404</h1>
                <div className="not-found__content">
                  <h4>Sajnos a keresett oldal nem található</h4>

                  <Link to="/" className="btn btn--primary not-found__button">
                    VISSZA A KEZDŐLAPRA
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
