import React from "react";
import type { Toast } from "../types/types";
import { ToastItem } from "./ToastItem";

interface Props {
  toasts: Toast[];
}

export function ToastList({ toasts }: Props) {
  return (
    <ol className="toast-list">
      {toasts.map((t) => (
        <li key={t.id}>
          <ToastItem toast={t} />
        </li>
      ))}
    </ol>
  );
}
