import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/images/logo.svg";
import useAuthContext from "../features/Auth/AuthContext/useAuthContext";
import useSignOut from "../features/Auth/useSignOut";

const Header = () => {
  const { auth } = useAuthContext();
  const { signOut, isLoading } = useSignOut();
  const [isMenuActive, setIsMenuActive] = useState(false);

  const toggleMenu = () => {
    setIsMenuActive((prev) => !prev);
  };

  const closeMenu = () => {
    if (window.innerWidth < 1200) {
      setIsMenuActive(false);
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", isMenuActive);
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [isMenuActive]);

  return (
    <header>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="header__inner">
              <a href="/" className="header__logo ofi-contain-center-center">
                <img src={logo} alt="Logo" />
              </a>

              <div
                className={`header__navigation ${
                  isMenuActive ? "is-active" : ""
                }`}
              >
                {auth ? (
                  <>
                    <Link
                      to="/profil"
                      className="menu-item"
                      onClick={closeMenu}
                    >
                      Profilom
                    </Link>
                    <button
                      className="btn btn--secondary"
                      disabled={isLoading}
                      onClick={() => {
                        setIsMenuActive(false);
                        signOut();
                      }}
                    >
                       {isLoading ? (
                        <div
                          className="spinner-border spinner-border-sm"
                          role="status"
                        >
                          <span className="visually-hidden">
                            KIJELENTKEZÉS...
                          </span>
                        </div>
                      ) : (
                        "KIJELENTKEZÉS"
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/bejelentkezes"
                      className="menu-item"
                      onClick={closeMenu}
                    >
                      Bejelentkezés
                    </Link>
                    <Link
                      to="/regisztracio"
                      className="menu-item"
                      onClick={closeMenu}
                    >
                      Regisztráció
                    </Link>
                  </>
                )}
              </div>

              <div
                className={`header__hamburger d-xl-none d-flex ${
                  isMenuActive ? "is-active" : ""
                }`}
                onClick={toggleMenu}
              >
                <div className="header__hamburger--inner"></div>
                <div className="header__hamburger--inner"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
