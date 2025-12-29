import useVerificationPage from "./VerificationPage.hooks";
import logo from "../../assets/images/logo.svg";

export default function VerificationPage() {
  const { isLoading } = useVerificationPage();
  return (
    <section className="section__public">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-5 col-12">
            <div className="verification-page__wrapper">
              <p className="verification-page__info">
                Megerősítés folyamatban...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
