import { Navigate, useLocation, useNavigate } from "react-router-dom";
import useLoginPage from "./LoginPage.hooks";
import LoginForm from "../../components/forms/LoginForm";
import logo from "../../assets/images/logo.svg";
import { useEffect } from "react";

const LoginPage = () => {
  const { auth, pageTitle, signIn, isLoading, errorMessage } = useLoginPage();
  const location = useLocation();
  const navigate = useNavigate();

  const redirectPath =
    location.state?.from ||
    new URLSearchParams(location.search).get("redirect") ||
    "/";
  const stateMessage = location.state?.message;

  if (auth) return <Navigate to={redirectPath} />;

  useEffect(() => {
    if (errorMessage && location.state?.message) {
      navigate(location.pathname, { replace: true });
    }
  }, [errorMessage]);

  const handleSignIn = async (credentials) => {
    const success = await signIn(credentials);
    if (success) {
      navigate(redirectPath);
    }
  };

  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-5">
            <div className="login-page__wrapper">
              <h4 className="login-page__title">{pageTitle}</h4>
              {stateMessage && (
                <p className="alert alert--error" role="alert">
                  {stateMessage}
                </p>
              )}
              {!isLoading && errorMessage && (
                <p className="alert alert--error" role="alert">
                  {errorMessage}
                </p>
              )}
              <LoginForm
                signIn={handleSignIn}
                isLoading={isLoading}
                errorMessage={errorMessage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
