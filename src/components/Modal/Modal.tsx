import { createPortal } from "react-dom";
import classes from "./Modal.module.scss";

export const Modal = ({ opened, onClose, children }: any) => {
  if (!opened) return null;

  const modalRoot = document.getElementById("modal-root")!;

  return createPortal(
    <div
      className={classes.overlay}
      onClick={onClose}
      data-testid="modal-overlay" // ДЛЯ ТЕСТОВ  ! ! ! !
    >
      <div className={classes.container} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    modalRoot,
  );
};
