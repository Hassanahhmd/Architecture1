"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { acts, performancePoses, poseBox, poseFile, type Act } from "./cast";
import { Sprite } from "./street-life";
import "./meet-architect.css";

type Stage = "street" | "coming" | Act | "ready";
type Labels = { ask: string; words: Record<Act, string>; close: string; name: string; role: string; line: string; facts: string[] };

/** Milliseconds before he notices, while the camera moves in. */
const cameraMove = 1000;
const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function Pose({ name }: { name: string }) {
  return <Sprite file={poseFile(name)} {...poseBox} className={`meet-pose meet-${name}`} />;
}

/** The street with the architect, as a small 3D cartoon, standing in the sun by the gate. Pressing him moves the camera in,
 *  in the same scene, and catches him off guard. Once his tie is straight he waves and says who he is. */
export function MeetArchitect({ labels, children }: { labels: Labels; children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("street");
  const person = useRef<HTMLButtonElement>(null);
  const closing = useRef<HTMLButtonElement>(null);
  const cast = useRef<HTMLSpanElement>(null);
  const visit = useRef(0);
  const open = stage !== "street";

  // leaving the page ends the performance
  useEffect(
    () => () => {
      visit.current++;
    },
    [],
  );

  const perform = async (thisVisit: number) => {
    // he starts when the camera is nearly there and all his poses are ready to be shown
    const poses = [...(cast.current?.querySelectorAll("img") ?? [])].map((pose) => pose.decode());
    await Promise.all([Promise.allSettled(poses), wait(cameraMove)]);
    for (const act of acts) {
      if (visit.current !== thisVisit) return;
      setStage(act.name);
      await wait(act.lasts);
    }
    if (visit.current === thisVisit) setStage("ready");
  };
  const show = () => {
    const thisVisit = ++visit.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage(still ? "ready" : "coming");
    requestAnimationFrame(() => {
      // the close button can take the focus, and his poses are there, only after this render
      closing.current?.focus({ preventScroll: true });
      if (!still) void perform(thisVisit);
    });
  };
  const hide = () => {
    visit.current++;
    setStage("street");
    requestAnimationFrame(() => person.current?.focus({ preventScroll: true }));
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (open && event.key === "Escape") hide();
  };
  const words = acts.find((act) => act.name === stage);

  return (
    <div className="meet" data-stage={stage} data-open={open || undefined} onKeyDown={onKeyDown}>
      <div className="meet-camera">
        {children}
        <div className="meet-dim" aria-hidden />
        <div className="meet-street">
          <button ref={person} type="button" onClick={show} inert={open} aria-expanded={open} className="meet-person">
            <span className="meet-glow" aria-hidden />
            <span ref={cast} className="meet-cast" aria-hidden>
              <Pose name="idle" />
              {open && performancePoses.map((name) => <Pose key={name} name={name} />)}
              {open && <Sprite file={poseFile("roll")} width={92} height={117} className="meet-roll" />}
            </span>
            <span className="meet-spark" aria-hidden />
            <span className="meet-tag">{labels.ask}</span>
          </button>
        </div>
      </div>
      {/* what he says before he is ready: a joke for the eye, so screen readers go straight to who he is */}
      {words && (
        <span key={words.name} aria-hidden className="meet-words">
          {labels.words[words.name]}
        </span>
      )}
      <div role="group" aria-label={labels.name} inert={!open} className="meet-panel">
        <div className="meet-arch" aria-hidden />
        <div className="meet-text">
          <p className="meet-name">{labels.name}</p>
          <p className="meet-role">{labels.role}</p>
          <p className="meet-line">{labels.line}</p>
          <ul className="meet-facts">
            {labels.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
      <button ref={closing} type="button" onClick={hide} aria-label={labels.close} inert={!open} className="meet-close">
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
