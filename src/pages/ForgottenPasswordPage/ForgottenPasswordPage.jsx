import useForgottenPasswordPage from "./ForgottenPasswordPage.hooks";
import ForgottenPasswordForm from "../../components/forms/ForgottenPasswordForm";
import logo from "../../assets/images/logo.svg";

const ForgottenPasswordPage = () => {
  const { sendResetEmail, isLoading, responseData } =
    useForgottenPasswordPage();

  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-5">
            <div className="forgotten-password-page__wrapper">
              <h4 className="forgotten-password-page__title">
                Elfelejtett jelszó
              </h4>

              {!isLoading && responseData?.http_code === 200 ? (
                <p className="alert alert--success" role="alert">
                  {responseData?.data}
                </p>
              ) : (
                <ForgottenPasswordForm
                  sendResetEmail={sendResetEmail}
                  isLoading={isLoading}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgottenPasswordPage;
