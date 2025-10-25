"use client";

import { useState, useId, type ChangeEvent } from "react";

export default function Counter({ initialCount = 0, initialStep = 1 }) {
    const [count, setCount] = useState<number>(initialCount);
    const [step, setStep] = useState<number>(initialStep);

    const canDecrement = count - step >= 0; 

    const increment = () => setCount(c => c + step);
    const decrement = () => setCount(c => Math.max(0, c - step));
    const reset = () => setCount(0);

    const onStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const next = Math.max(1, Number(e.target.value) || 1);
        setStep(next);
    };
    const stepId = useId();
    return(
        <section    
        aria-label="Counter"
        style={{
            display: "grid",
            gap: "12px",
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: 12,
            maxWidth: 360, 
        }}
        >
            <div>
                <label htmlFor={stepId} style={{ fontWeight: 600}}>
                    Step
                </label>
                <input 
                id={stepId}
                type="number"
                min={1}
                value={step}
                onChange={onStepChange}
                inputMode="numeric"
                style={{ width: "100%", padding: "8px", marginTop: "6px"}}
                />
            </div>
            <div aria-live="polite" role='status' style={{ fontSize: 18, fontWeight: 700 }}>
                Count: {count}
            </div>
            <div style={{ display: "flex", gap: 8}}>
                <button type="button" onClick={increment} style={{ padding: "8px 12px"}}>
                    +{step}
                </button>
                <button
                type="button"
                onClick={decrement}
                disabled={!canDecrement}
                aria-disabled={!canDecrement}
                style={{ padding: "8px 12px"}}
                >
                    -{step}
                </button>
                <button
                type="button"
                onClick={reset}
                style={{ padding: "8px 12px", marginLeft: "auto" }}
                >
                    Reset
                </button>
            </div>
        </section>
    );
    
}