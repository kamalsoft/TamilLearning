// Uses the device's text-to-speech voice. This is NOT reviewed native audio.
export function speakTamil(text: string, rate = 1): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ta-IN";
  u.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  return true;
}
