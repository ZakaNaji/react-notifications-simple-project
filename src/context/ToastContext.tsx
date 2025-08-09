import type { ReactNode } from "react";
import { createContext, useContext, useReducer } from "react";
import type { ToastProviderValue } from "../types/types";
import { initState, reducer } from "../reducers/toastReducer";

const ToastContext = createContext<ToastProviderValue | null>(null);

function ToastProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initState);
  return (
    <ToastContext.Provider value={{ state, dispatch }}>
      {children}
    </ToastContext.Provider>
  );
}

const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined || context === null) {
    throw new Error("Context can't be user outside the provider");
  }
  return context;
};

export { ToastProvider, useToast };
