// Plays Tamil text in the learner's chosen voice.
// "default": the device text-to-speech voice (not reviewed native audio).
// "recorded": the learner's own recording of that text, if one exists; otherwise the device voice.
import { getRecording } from "./recordings";

export type AudioSource = "default" | "recorded";
let source: AudioSource = "default";

// Called by ProfileProvider whenever the setting changes, so every listen button follows it.
export function setAudioSource(next: AudioSource) {
  source = next;
}

function speakDefault(text: string, rate: number): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ta-IN";
  u.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  return true;
}

async function playRecording(text: string, rate: number): Promise<boolean> {
  const blob = await getRecording(text);
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  audio.playbackRate = rate;
  audio.onended = () => URL.revokeObjectURL(url);
  try {
    await audio.play();
    return true;
  } catch {
    URL.revokeObjectURL(url);
    return false;
  }
}

export function speakTamil(text: string, rate = 1): boolean {
  if (source === "recorded") {
    void playRecording(text, rate).then((ok) => {
      if (!ok) speakDefault(text, rate); // no recording for this item yet
    });
    return true;
  }
  return speakDefault(text, rate);
}
