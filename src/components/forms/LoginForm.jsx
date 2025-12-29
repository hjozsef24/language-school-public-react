import { useFormik } from "formik";
import { Link } from "react-router-dom";
import * as Yup from "yup";

const LoginForm = ({ signIn, isLoading }) => {
  const onSubmit = (values) => {
    signIn(values);
  };

  const initialValues = { email: "", password: "" };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Nem megfelelő e-mail cím")
      .required("A mező kitöltése kötelező"),
    password: Yup.string().required("A mező kitöltése kötelező"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <form onSubmit={formik.handleSubmit} className="form__login">
      <div className="input-group">
        <label htmlFor="email" className="form-label">
          Email cím
        </label>
        <input
          type="email"
          className={`${
            formik.touched.email && formik.errors.email ? "is-invalid" : ""
          }`}
          id="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.email && formik.errors.email && (
          <p className="helper-text is-error">{formik.errors.email}</p>
        )}
      </div>

      <div className="input-group">
        <label htmlFor="password" className="form-label">
          Jelszó
        </label>
        <input
          type="password"
          className={`${
            formik.touched.password && formik.errors.password
              ? "is-invalid"
              : ""
          }`}
          id="password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="helper-text is-error">{formik.errors.password}</p>
        )}
      </div>

      <button type="submit" className="btn btn--primary" disabled={isLoading}>
        {isLoading ? (
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">BEJELENTKEZÉS...</span>
          </div>
        ) : (
          "BEJELENTKEZÉS"
        )}
      </button>

      <div className="secondary-navigation">
        <Link to="/elfelejtett-jelszo" className="btn btn--text">
          ELFELEJTETTED A JELSZAVAD?
        </Link>
        <Link to="/regisztracio" className="btn btn--secondary">
          REGISZTRÁCIÓ
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;
