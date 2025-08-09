import React from "react";
import { ToastHost } from "./components/ToastHost";
import { DemoPanel } from "./components/DemoPanel";
import { ToastProvider } from "./context/ToastContext";
export default function App() {
  return (
    <ToastProvider>
      <div className="app">
        <h1>Toast Center (Context + Reducer practice)</h1>
        <DemoPanel />
        <ToastHost />
      </div>
    </ToastProvider>
  );
}
