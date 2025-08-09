import type { ToastAction, ToastState } from "../types/types";

const initState: ToastState = {
  toasts: [],
};

const reducer = (state: ToastState, action: ToastAction): ToastState => {
  switch (action.type) {
    case "ADD_TOAST": {
      const newToast = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      };
      return {
        toasts: [...state.toasts, newToast],
      };
    }
    case "REMOVE_TOAST":
      return {
        toasts: [...state.toasts.filter((el) => el.id !== action.payload.id)],
      };
    case "CLEAR_TOASTS":
      return initState;
    default:
      throw new Error("Unknow action");
  }
};

export { reducer, initState };
