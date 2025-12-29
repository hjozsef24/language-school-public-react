import { useFormik } from "formik";
import * as Yup from "yup";

const ResetPasswordForm = ({ handleResetPassword, isLoading, error }) => {
    const initialValues = {
        password: "",
        password_confirmation: "",
    };

    const validationSchema = Yup.object({
        password: Yup.string()
            .required("Jelszó megadása kötelező")
            .min(8, "A jelszónak legalább 8 karakter hosszúnak kell lennie"),
        password_confirmation: Yup.string()
            .required("Erősítse meg a jelszót")
            .oneOf([Yup.ref("password"), null], "A jelszavaknak egyezniük kell"),
    });

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: (values) => handleResetPassword(values),
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="mb-3 input-group">
                <label htmlFor="password" className="form-label">
                    Új jelszó
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password && (
                    <p className="helper-text is-error">{formik.errors.password}</p>
                )}
            </div>

            <div className="mb-3 input-group">
                <label htmlFor="password_confirmation" className="form-label">
                    Jelszó megerősítése
                </label>
                <input
                    type="password"
                    id="password_confirmation"
                    name="password_confirmation"
                    className={`form-control ${formik.touched.password_confirmation && formik.errors.password_confirmation ? 'is-invalid' : ''}`}
                    value={formik.values.password_confirmation}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.password_confirmation && formik.errors.password_confirmation && (
                    <p className="helper-text is-error">{formik.errors.password_confirmation}</p>
                )}
            </div>

            {error && (
                <p className="alert alert--error" role="alert">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="btn btn--primary w-100 mt-3"
                disabled={isLoading}
            >
                {isLoading ? (
                    <div
                        className="spinner-border text-light spinner-border-sm"
                        role="status"
                    >
                        <span className="visually-hidden">MENTÉS...</span>
                    </div>
                ) : (
                    "MENTÉS"
                )}
            </button>
        </form>
    );
};

export default ResetPasswordForm;
