import { useState } from "react";
import { CampaignDemo } from "./CampaignDemo";
import { RegistrationDemo } from "./RegistrationDemo";
import { RoutineDemo } from "./RoutineDemo";
import { WordChainDemo } from "./WordChainDemo";

const tabs = [
  { id: "register", label: "Registration" },
  { id: "chain", label: "Word chain" },
  { id: "sites", label: "Campaigns" },
  { id: "routine", label: "Product page" },
] as const;

type DemoId = (typeof tabs)[number]["id"];

export function DemoStage({ initial = "register" }: { initial?: DemoId }) {
  const [current, setCurrent] = useState<DemoId>(initial);

  return (
    <div className="stage">
      <div
        className="stage-tabs"
        role="tablist"
        aria-label="Interfaces"
        onKeyDown={(event) => {
          const index = tabs.findIndex((tab) => tab.id === current);
          if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
          event.preventDefault();
          const next =
            event.key === "ArrowRight" || event.key === "ArrowDown"
              ? tabs[(index + 1) % tabs.length].id
              : tabs[(index - 1 + tabs.length) % tabs.length].id;
          setCurrent(next);
          requestAnimationFrame(() => {
            document.querySelector<HTMLButtonElement>(`[data-demo="${next}"]`)?.focus();
          });
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            data-demo={tab.id}
            aria-selected={current === tab.id}
            tabIndex={current === tab.id ? 0 : -1}
            onClick={() => setCurrent(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="stage-panel" role="tabpanel">
        {current === "register" ? <RegistrationDemo /> : null}
        {current === "chain" ? <WordChainDemo /> : null}
        {current === "sites" ? <CampaignDemo /> : null}
        {current === "routine" ? <RoutineDemo /> : null}
      </div>
    </div>
  );
}

export type { DemoId };
