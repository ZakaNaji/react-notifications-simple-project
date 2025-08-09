export type ToastVariant = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string; // generate in reducer when adding
  title?: string;
  message: string;
  variant: ToastVariant;
  // optional QoL fields
  duration?: number; // ms; undefined = sticky
  createdAt: number;
}

export type ToastAction =
  | { type: "ADD_TOAST"; payload: Omit<Toast, "id" | "createdAt"> }
  | { type: "REMOVE_TOAST"; payload: { id: string } }
  | { type: "CLEAR_TOASTS" }
  | { type: "EXPIRE_TOASTS" }; // optional: remove those past duration

export interface ToastState {
  toasts: Toast[];
}

export type ToastProviderValue = {
  state: ToastState;
  dispatch: React.ActionDispatch<[action: ToastAction]>;
};
