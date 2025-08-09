import React from "react";
import { ToastList } from "./ToastList";

// Renders wherever you place it (top-right overlay, footer, etc.)
export function ToastHost() {
  // TODO: read toasts from your ToastContext (state.toasts)
  // const { state } = useToast();  // you implement useToast()
  // return <ToastList toasts={state.toasts} />

  return (
    <div className="toast-host">
      {/* replace with: <ToastList toasts={state.toasts} /> */}
      <div className="placeholder">[Toast list goes here]</div>
    </div>
  );
}
