import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useSearchParams } from "react-router-dom";
import { getLanguageCode } from "../../utils/utils";

const RegistrationForm = ({ register, isLoading, languages, levels }) => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const language = searchParams.get("language");
  const level = searchParams.get("level");
  const name = searchParams.get("name");

  const initialValues = {
    name: name || "",
    email: email || "",
    password: "",
    passwordConfirmation: "",
    language: language || "",
    level: level || "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("A mező kitöltése kötelező"),
    email: Yup.string()
      .email("Nem megfelelő formátum")
      .required("A mező kitöltése kötelező"),
    password: Yup.string().required("A mező kitöltése kötelező"),
    passwordConfirmation: Yup.string()
      .oneOf([Yup.ref("password"), null], "A megadott jelszavak nem egyeznek")
      .required("A mező kitöltése kötelező"),
    language: Yup.string().required("A mező kitöltése kötelező"),
    level: Yup.string().required("A mező kitöltése kötelező"),
  });

  const onSubmit = (values) => {
    register(values);
  };

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit,
  });

  return (
    <form onSubmit={formik.handleSubmit} className="form__registration">
      <div className="input-group mb-3">
        <label htmlFor="name">Név</label>
        <input
          id="name"
          type="text"
          className={`form-control ${
            formik.touched.name && formik.errors.name ? "is-invalid" : ""
          }`}
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="off"
        />
        {formik.touched.name && formik.errors.name && (
          <p className="helper-text is-error">{formik.errors.name}</p>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="email">Email cím</label>
        <input
          id="email"
          type="email"
          className={`form-control ${
            formik.touched.email && formik.errors.email ? "is-invalid" : ""
          }`}
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="off"
        />
        {formik.touched.email && formik.errors.email && (
          <p className="helper-text is-error">{formik.errors.email}</p>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="password">Jelszó</label>
        <input
          id="password"
          type="password"
          className={`form-control ${
            formik.touched.password && formik.errors.password
              ? "is-invalid"
              : ""
          }`}
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="off"
        />
        {formik.touched.password && formik.errors.password && (
          <p className="helper-text is-error">{formik.errors.password}</p>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="passwordConfirmation">Jelszó megerősítése</label>
        <input
          id="passwordConfirmation"
          type="password"
          className={`form-control ${
            formik.touched.passwordConfirmation &&
            formik.errors.passwordConfirmation
              ? "is-invalid"
              : ""
          }`}
          name="passwordConfirmation"
          value={formik.values.passwordConfirmation}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="off"
        />
        {formik.touched.passwordConfirmation &&
          formik.errors.passwordConfirmation && (
            <p className="helper-text is-error">
              {formik.errors.passwordConfirmation}
            </p>
          )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="language">Nyelv</label>
        <select
          id="language"
          className={`form-control ${
            formik.touched.language && formik.errors.language
              ? "is-invalid"
              : ""
          }`}
          name="language"
          value={formik.values.language}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="" label="Válasszon nyelvet" />
          {languages.map((language) => (
            <option
              key={language}
              value={getLanguageCode(language)}
              label={language}
            />
          ))}
        </select>
        {formik.touched.language && formik.errors.language && (
          <p className="helper-text is-error">{formik.errors.language}</p>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="level">Szint</label>
        <select
          id="level"
          className={`form-control ${
            formik.touched.level && formik.errors.level ? "is-invalid" : ""
          }`}
          name="level"
          value={formik.values.level}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="" label="Válasszon szintet" />
          {levels.map((level) => (
            <option key={level} value={level.toLowerCase()} label={level} />
          ))}
        </select>
        {formik.touched.level && formik.errors.level && (
          <p className="helper-text is-error">{formik.errors.level}</p>
        )}
      </div>

      <div className="secondary-navigation">
        <button type="submit" className="btn btn--primary" disabled={isLoading}>
          {isLoading ? (
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">REGISZTRÁCIÓ...</span>
            </div>
          ) : (
            "REGISZTRÁCIÓ"
          )}
        </button>

        <Link
          to={{
            pathname: "/szintfelmero-teszt",
            search: formik.values.name
              ? `?name=${encodeURIComponent(formik.values.name)}`
              : "",
          }}
          className="btn btn--secondary"
        >
          TESZT KITÖLTÉSE
        </Link>
      </div>
    </form>
  );
};

export default RegistrationForm;
