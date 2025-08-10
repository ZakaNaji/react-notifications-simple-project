import React, { useState } from "react";
import type { ToastVariant } from "../types/types";
import { useToast } from "../context/ToastContext";

export function DemoPanel() {
  const [msg, setMsg] = useState("Saved successfully");
  const [variant, setVariant] = useState<ToastVariant>("success");
  const [duration, setDuration] = useState<number>(3000);

  const { dispatch } = useToast();

  const addToast = () => {
    dispatch({
      type: "ADD_TOAST",
      payload: {
        message: msg,
        variant,
        title: variant.toUpperCase(),
        duration,
      },
    });
  };

  const clearAll = () => {
    dispatch({ type: "CLEAR_TOASTS" });
  };

  return (
    <section className="demo-panel">
      <div className="row">
        <input value={msg} onChange={(e) => setMsg(e.target.value)} />
        <select
          value={variant}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setVariant(e.target.value as ToastVariant)
          }
        >
          <option value="success">success</option>
          <option value="error">error</option>
          <option value="info">info</option>
          <option value="warning">warning</option>
        </select>
        <input
          type="number"
          min={0}
          step={500}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          title="duration (ms), 0 = sticky"
        />
        <button onClick={addToast}>Add toast</button>
        <button onClick={clearAll}>Clear all</button>
      </div>
      <DispatcherOnly />
    </section>
  );
}

const DispatcherOnly = () => {
  const { dispatch } = useToast();
  console.log("Dispatcher only compoent changed");
  return <div>Dispatcher only COmponent</div>;
};
