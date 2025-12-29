import { Link, Navigate } from "react-router-dom";
import RegistrationForm from "../../components/forms/RegistrationForm";
import useRegistrationPage from "./RegistrationPage.hooks";
import logo from "../../assets/images/logo.svg";

const RegistrationPage = () => {
  const {
    auth,
    register,
    isLoading,
    errorMessage,
    languages,
    levels,
  } = useRegistrationPage();

  if (auth) return <Navigate to="/" />;

  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-5">
            <div className="registration-page__wrapper">
              <h4 className="registration-page__title">Regisztráció</h4>
              {!isLoading && errorMessage && (
                <p className="alert alert--error" role="alert">
                  {errorMessage}
                </p>
              )}
              <RegistrationForm
                register={register}
                isLoading={isLoading}
                errorMessage={errorMessage}
                languages={languages}
                levels={levels}
              />

              <Link to={"/bejelentkezes"} className="btn btn--text mx-auto mt-3">BEJELENTKEZÉS</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationPage;
