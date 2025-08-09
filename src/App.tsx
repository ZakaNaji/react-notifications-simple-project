import React from "react";
import { ToastHost } from "./components/ToastHost";
import { DemoPanel } from "./components/DemoPanel";

// TODO: Wrap the app with your ToastProvider once you implement it
export default function App() {
  return (
    // <ToastProvider>  ← you’ll add this
    <div className="app">
      <h1>Toast Center (Context + Reducer practice)</h1>
      <DemoPanel />
      <ToastHost />
    </div>
    // </ToastProvider>
  );
}
