import { useFormik } from "formik";
import * as Yup from "yup";

const ProfileForm = ({ onSubmit, initialData }) => {
  const validationSchema = Yup.object({
    name: Yup.string()
      .required("A név megadása kötelező")
      .min(3, "A névnek legalább 3 karakter hosszúnak kell lennie")
      .max(50, "A névnek kevesebb mint 50 karakternek kell lennie"),
    email: Yup.string()
      .email("Érvénytelen email cím")
      .required("Az email megadása kötelező"),
    password: Yup.string()
      .min(8, "A jelszónak legalább 8 karakter hosszúnak kell lennie")
      .max(20, "A jelszónak kevesebb mint 20 karakter hosszúnak kell lennie")
      .matches(
        /^(?=.*[A-Z])(?=.*\d)/,
        "A jelszónak tartalmaznia kell legalább egy nagybetűt és egy számot"
      ),
    password_confirmation: Yup.string()
      .oneOf([Yup.ref("password"), null], "A jelszavaknak meg kell egyezniük")
      .when("password", {
        is: (password) => password && password.length > 0,
        then: () => Yup.string().required("A jelszó megerősítése kötelező"),
      }),
  });

  const initialValues = {
    name: initialData?.name || "",
    email: initialData?.email || "",
    password: "",
    password_confirmation: "",
  };

  const handleOnSubmit = (values) => {
    onSubmit(initialData.id, values);
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleOnSubmit,
  });

  return (
    <form onSubmit={formik.handleSubmit} className="form__profile">
      <div className="input-group mb-3">
        <label htmlFor="name">Név</label>
        <input
          type="text"
          className="form-control"
          id="name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          required
          autoComplete="off"
        />
        {formik.touched.name && formik.errors.name && (
          <div className="text-danger">{formik.errors.name}</div>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="email">Email cím</label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          required
          autoComplete="off"
        />
        {formik.touched.email && formik.errors.email && (
          <div className="text-danger">{formik.errors.email}</div>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="password">Új jelszó</label>
        <input
          type="password"
          className="form-control"
          id="password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="new-password"
        />
        <p className="helper-text d-block">
          Hagyja üresen, ha nem szeretné megváltoztatni.
        </p>
        {formik.touched.password && formik.errors.password && (
          <div className="text-danger">{formik.errors.password}</div>
        )}
      </div>

      <div className="input-group mb-3">
        <label htmlFor="password_confirmation">Jelszó megerősítése</label>
        <input
          type="password"
          className="form-control"
          id="password_confirmation"
          name="password_confirmation"
          value={formik.values.password_confirmation}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          autoComplete="new-password"
        />
        {formik.touched.password_confirmation &&
          formik.errors.password_confirmation && (
            <div className="text-danger">
              {formik.errors.password_confirmation}
            </div>
          )}
      </div>

      <div className="form__profile__actions">
        <button type="submit" className="btn btn--primary">
          MENTÉS
        </button>
      </div>
    </form>
  );
};
export default ProfileForm;
