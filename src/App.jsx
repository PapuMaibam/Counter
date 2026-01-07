import React, { useState } from "react";
import "./Counter.css";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const onIncrement = () => setCount((c) => c + step);
  const onDecrement = () => setCount((c) => c - step);

  const onStepChange = (value) => {
    const num = Number(value);
    setStep(Number.isFinite(num) && num !== 0 ? num : 1);
  };

  const onReset = () => {
    setCount(0);
    setStep(1);
  };

  return (
    <div className="page">
      <div className="counter">
        <h2> Tech Counter</h2>

        <div className="row">
          Count: <b>{count}</b>
        </div>

        <div className="row">
          <label>
            Step:
            <input
              type="number"
              value={step}
              onChange={(e) => onStepChange(e.target.value)}
            />
          </label>
        </div>

        <div className="row">
          <button onClick={onDecrement}>−</button>
          <button onClick={onIncrement}>+</button>
          <button className="reset" onClick={onReset}>Reset</button>
        </div>
      </div>
    </div>
  );
}
