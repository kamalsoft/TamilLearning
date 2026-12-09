// Uses the device's text-to-speech voice. This is NOT reviewed native audio.
export function speakTamil(text: string): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ta-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  return true;
}
