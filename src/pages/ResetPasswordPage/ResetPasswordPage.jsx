import ResetPasswordForm from "../../components/forms/ResetPasswordForm";
import useResetPasswordPage from "./ResetPasswordPage.hooks";

const ResetPasswordPage = () => {
  const { handleResetPassword, isLoading, error, httpStatus } =
    useResetPasswordPage();

  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-5">
            <div className="reset-password-page__wrapper">
              <h4 className="reset-password-page__title">
                Jelszó visszaállítása
              </h4>
              {!isLoading && httpStatus === 200 ? (
                <>
                  <p className="alert alert--success my-3" role="alert">
                    A jelszavát sikeresen megváltoztattuk.
                  </p>
                  <a className="btn btn--primary w-100" href="/bejelentkezes">
                    BEJELENTKEZÉS
                  </a>
                </>
              ) : (
                <ResetPasswordForm
                  handleResetPassword={handleResetPassword}
                  isLoading={isLoading}
                  error={error}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPasswordPage;
