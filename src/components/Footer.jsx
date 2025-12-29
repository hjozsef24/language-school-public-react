import logo from "../assets/images/logo.svg";
import useAppContext from "../features/AppContext/useAppContext";

const Footer = () => {
  const { documents } = useAppContext();

  return (
    <footer>
      <a href="/" className="footer__logo ofi-contain-center-center">
        <img src={logo} alt="Logo" />
      </a>

      {documents.length > 0 && (
        <div className="footer__navigation__menu">
          {documents.map((doc, index) => {
            let label = "";
            if (doc.type === "gdpr") label = "Adatvédelem";
            else if (doc.type === "impressum") label = "Impresszum";

            return (
              <a
                key={index}
                href={`${import.meta.env.VITE_BASE_URL}/${doc.path}`}
                className="menu-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            );
          })}
        </div>
      )}

      <div className="footer__additional">
        <p className="footer__copyright">
          &copy; {new Date().getFullYear()} Lingua Studio
        </p>
      </div>
    </footer>
  );
};
export default Footer;
