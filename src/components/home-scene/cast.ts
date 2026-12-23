/** What happens to him before he introduces himself, and for how many milliseconds. */
export const acts = [
  { name: "caught", lasts: 1700 },
  { name: "tie", lasts: 1500 },
  { name: "ahem", lasts: 1000 },
] as const;
export type Act = (typeof acts)[number]["name"];

/** Every pose is drawn in the same box, with his feet on the same line. */
export const poseBox = { width: 420, height: 660 };
export const performancePoses = ["caught", "tie", "ahem", "hand", "ready"] as const;
export const poseFile = (pose: string) => `architect-${pose}`;
