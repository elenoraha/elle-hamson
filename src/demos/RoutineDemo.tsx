import { useState } from "react";

const steps = [
  {
    id: "cleanse",
    step: "01 Cleanse",
    name: "Take off the day",
    note: "Clears the surface. Use it first.",
    price: 18,
  },
  {
    id: "exfoliate",
    step: "02 Exfoliate",
    name: "Take off a layer",
    note: "Lifts what's dull. Use it after cleansing.",
    price: 24,
  },
  {
    id: "treat",
    step: "03 Treat",
    name: "Leave it on",
    note: "Stays on. Use it last.",
    price: 32,
  },
];

export function RoutineDemo() {
  const [active, setActive] = useState(steps[0]);
  const [picked, setPicked] = useState<string[]>(["cleanse"]);
  const selected = steps.filter((step) => picked.includes(step.id));
  const total = selected.reduce((sum, step) => sum + step.price, 0);

  function toggle(id: string) {
    setPicked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="routine">
      <div className="routine-marquee" aria-hidden="true">
        <span>Not a template · Two pages · Product first · Not a template · Two pages · Product first</span>
      </div>
      <div className="routine-body">
        <div>
          <p className="routine-mark">scottperry.skincare</p>
          <div className="routine-steps" role="tablist" aria-label="Routine steps">
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active.id === step.id}
                onClick={() => setActive(step)}
              >
                <span>{step.step}</span>
                {step.name}
              </button>
            ))}
          </div>
          <div className="routine-detail" role="tabpanel">
            <h3>{active.name}</h3>
            <p>{active.note}</p>
            <button type="button" onClick={() => toggle(active.id)}>
              {picked.includes(active.id) ? "Remove from receipt" : "Add to receipt"}
            </button>
          </div>
        </div>
        <aside className="receipt" aria-label="Receipt">
          <p>The receipt</p>
          <ul>
            {selected.length ? (
              selected.map((step) => (
                <li key={step.id}>
                  <span>{step.name}</span>
                  <span>${step.price}</span>
                </li>
              ))
            ) : (
              <li>Nothing selected</li>
            )}
          </ul>
          <p className="receipt-total">
            <span>Total</span>
            <span>${total}</span>
          </p>
        </aside>
      </div>
    </div>
  );
}
