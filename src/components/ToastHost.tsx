import React from "react";
import { ToastList } from "./ToastList";
import { useToast } from "../context/ToastContext";

// Renders wherever you place it (top-right overlay, footer, etc.)
export function ToastHost() {
  const { state } = useToast(); // you implement useToast()

  return (
    <div className="toast-host">
      <ToastList toasts={state.toasts} />
    </div>
  );
}
