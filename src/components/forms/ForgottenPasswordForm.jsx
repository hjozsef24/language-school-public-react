import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";

const ForgottenPasswordForm = ({ sendResetEmail, isLoading }) => {
  const initialValues = {
    email: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Érvénytelen formátum")
      .required("A mező kitöltése kötelező"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => sendResetEmail(values),
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="mb-3 input-group">
          <label htmlFor="email" className="form-label">
            E-mail cím
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${
              formik.touched.email && formik.errors.email ? "is-invalid" : ""
            }`}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="helper-text is-error">{formik.errors.email}</p>
          )}
      </div>
      <button
        type="submit"
        className="btn btn--primary w-100"
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">JELSZÓ EMLÉKEZTETŐ KÜLDÉSE...</span>
          </div>
        ) : (
          "JELSZÓ EMLÉKEZTETŐ KÜLDÉSE"
        )}
      </button>
    </form>
  );
};

export default ForgottenPasswordForm;
