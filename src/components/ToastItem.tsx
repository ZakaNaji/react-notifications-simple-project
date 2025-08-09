import React from "react";
import type { Toast } from "../types/types";
import { useToast } from "../context/ToastContext";

interface Props {
  toast: Toast;
}

export function ToastItem({ toast }: Props) {
  const { dispatch } = useToast();

  const onClose = () => {
    dispatch({ type: "REMOVE_TOAST", payload: { id: toast.id } });
  };

  return (
    <div className={`toast toast--${toast.variant}`}>
      {toast.title && <strong className="toast-title">{toast.title}</strong>}
      <div className="toast-message">{toast.message}</div>
      <button className="toast-close" aria-label="Close" onClick={onClose}>
        ×
      </button>
    </div>
  );
}
