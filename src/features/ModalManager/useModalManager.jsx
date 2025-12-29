import { useCallback, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import ModalContext from "./ModalContext";

export default function useModalManager(container) {
  const [isShown, setIsShown] = useState(false);
  const show = useCallback(() => setIsShown(true), []);
  const hide = useCallback(() => setIsShown(false), []);
  const toggle = useCallback(() => setIsShown((prev) => !prev), []);

  useEffect(() => {
    const className = "is-modal-open";
    const elements = [document.body, document.documentElement];

    elements.forEach((el) => el.classList.toggle(className, isShown));

    return () => {
      elements.forEach((el) => el.classList.remove(className));
    };
  }, [isShown]);

  const ModalManager = useCallback(
    ({ children }) => {
      if (!isShown) return null;

      return createPortal(
        <ModalContext.Provider value={{ isShown, hide, toggle }}>
          {children}
        </ModalContext.Provider>,
        container
      );
    },
    [container, isShown, toggle, hide]
  );

  return { ModalManager, isShown, show, hide, toggle };
}
