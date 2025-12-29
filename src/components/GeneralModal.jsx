import useModalContext from "../features/ModalManager/useModalContext";
import close from "../assets/images/close.svg";

export default function GeneralModal({ children, title = "", className = "" }) {
  const { hide } = useModalContext();

  return (
    <div className={`modal__general ${className}`}>
      <div className="modal__general__header">
        {title && <h4>{title}</h4>}
        <img
          src={close}
          alt=""
          onClick={hide}
          className="modal__general__close"
        />
      </div>
      <div className="modal__content">{children}</div>
    </div>
  );
}
