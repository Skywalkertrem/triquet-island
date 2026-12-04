import { phases } from "./content.ts";

function requiredElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Missing timeline element: ${selector}`);
  }
  return element;
}

export function setupTimeline() {
  const navigation = requiredElement<HTMLDivElement>("#timeline-navigation");
  const panel = requiredElement<HTMLElement>("#phase-panel");
  const content = requiredElement<HTMLDivElement>("#phase-content");
  const previous = requiredElement<HTMLButtonElement>("#phase-previous");
  const next = requiredElement<HTMLButtonElement>("#phase-next");
  const progress = requiredElement<HTMLDivElement>("#timeline-progress");
  const count = requiredElement<HTMLSpanElement>("#phase-count");
  const buttons: HTMLButtonElement[] = [];
  let selectedIndex = 0;

  phases.forEach((phase, index) => {
    const button = document.createElement("button");
    button.className = "timeline-stop";
    button.type = "button";
    button.id = `timeline-${phase.id}`;
    button.setAttribute("aria-controls", "phase-panel");
    button.setAttribute("aria-pressed", String(index === selectedIndex));
    button.dataset.index = String(index);

    const marker = document.createElement("span");
    marker.className = "timeline-marker";
    marker.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "timeline-stop-name";
    name.textContent = phase.shortName;

    const range = document.createElement("span");
    range.className = "timeline-stop-range";
    range.textContent = phase.shortRange;

    button.append(marker, name, range);
    button.addEventListener("click", () => selectPhase(index));
    button.addEventListener("keydown", (event) => {
      let targetIndex: number | null = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        targetIndex = Math.min(index + 1, phases.length - 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        targetIndex = Math.max(index - 1, 0);
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = phases.length - 1;
      }
      if (targetIndex !== null) {
        event.preventDefault();
        selectPhase(targetIndex);
        buttons[targetIndex].focus();
      }
    });
    navigation.append(button);
    buttons.push(button);
  });

  function setText(selector: string, value: string) {
    requiredElement<HTMLElement>(selector).textContent = value;
  }

  function selectPhase(index: number) {
    selectedIndex = index;
    const phase = phases[index];

    buttons.forEach((button, buttonIndex) => {
      const isSelected = buttonIndex === index;
      button.setAttribute("aria-pressed", String(isSelected));
      button.classList.toggle("is-selected", isSelected);
    });

    panel.dataset.scene = phase.scene;
    panel.setAttribute("aria-labelledby", `timeline-${phase.id}`);
    setText("#phase-context", phase.context);
    setText("#phase-date", phase.dateRange);
    setText("#phase-name", phase.name);
    setText("#phase-intro", phase.intro);
    setText("#phase-landscape", phase.landscape);
    setText("#phase-lifeways", phase.lifeways);
    setText("#phase-evidence-title", phase.evidenceTitle);
    setText("#phase-evidence", phase.evidence);
    setText("#phase-source", phase.source);
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(phases.length).padStart(2, "0")}`;

    const translation = requiredElement<HTMLDivElement>("#phase-translation");
    translation.hidden = phase.translation === null;
    if (phase.translation) {
      setText("#phase-translation-text", `“${phase.translation}”`);
      const phrase = requiredElement<HTMLParagraphElement>("#phase-original-phrase");
      phrase.hidden = phase.originalPhrase === null;
      phrase.textContent = phase.originalPhrase ?? "";
    }

    const findings = requiredElement<HTMLUListElement>("#phase-findings");
    findings.replaceChildren();
    phase.findings.forEach((finding) => {
      const item = document.createElement("li");
      item.textContent = finding;
      findings.append(item);
    });

    previous.disabled = index === 0;
    next.disabled = index === phases.length - 1;
    previous.setAttribute(
      "aria-label",
      index === 0
        ? "At the present day"
        : `Return toward the present: ${phases[index - 1].shortName}`,
    );
    next.setAttribute(
      "aria-label",
      index === phases.length - 1
        ? "At the earliest phase"
        : `Go further back in time: ${phases[index + 1].shortName}`,
    );
    progress.style.setProperty("--progress", `${(index / (phases.length - 1)) * 100}%`);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      content.animate(
        [
          { opacity: 0.35, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 360, easing: "cubic-bezier(.2,.7,.2,1)" },
      );
    }
  }

  previous.addEventListener("click", () => selectPhase(Math.max(selectedIndex - 1, 0)));
  next.addEventListener("click", () => selectPhase(Math.min(selectedIndex + 1, phases.length - 1)));
  selectPhase(0);
}
