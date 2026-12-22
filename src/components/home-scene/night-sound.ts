/** Breeze, rustling palms and slow soft notes. Nothing is fetched until the visitor turns the sound on. */
const url = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/audio/night-breeze.mp3`;
/** The file is a 64 s loop with one spare second on each side, so mp3 padding never reaches the seam. */
const LOOP_START = 1;
const LOOP_SECONDS = 64;
const VOLUME = 0.55;

export type NightSound = { play: () => Promise<void>; stop: () => void; destroy: () => void };

export function createNightSound(): NightSound {
  const context = new AudioContext();
  const gain = context.createGain();
  gain.gain.value = 0;
  gain.connect(context.destination);
  let wanted = false;
  let loading: Promise<void> | null = null;

  const load = async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`night sound: ${response.status}`);
    const source = context.createBufferSource();
    source.buffer = await context.decodeAudioData(await response.arrayBuffer());
    source.loop = true;
    source.loopStart = LOOP_START;
    source.loopEnd = LOOP_START + LOOP_SECONDS;
    source.connect(gain);
    source.start(0, LOOP_START);
  };
  const fade = (to: number, timeConstant: number) => {
    gain.gain.cancelScheduledValues(context.currentTime);
    gain.gain.setTargetAtTime(to, context.currentTime, timeConstant);
  };
  // a page in the background goes quiet
  const visibility = () => {
    if (document.hidden) void context.suspend();
    else if (wanted) void context.resume();
  };
  document.addEventListener("visibilitychange", visibility);

  return {
    play: async () => {
      wanted = true;
      void context.resume();
      loading ??= load();
      try {
        await loading;
      } catch (error) {
        loading = null;
        wanted = false;
        throw error;
      }
      if (wanted) fade(VOLUME, 1.1);
    },
    stop: () => {
      wanted = false;
      fade(0, 0.35);
    },
    destroy: () => {
      document.removeEventListener("visibilitychange", visibility);
      void context.close();
    },
  };
}
