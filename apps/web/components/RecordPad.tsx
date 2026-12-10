"use client";

import { useEffect, useRef, useState } from "react";
import { deleteRecording, getRecording, saveRecording } from "@/lib/audio/recordings";

type Phase = "idle" | "requesting" | "recording" | "review";
const MAX_SECONDS = 20;

const MESSAGES = {
  unsupported: "This browser cannot record audio. Try Chrome, Edge or Safari.",
  blocked: "Microphone access is blocked. Allow the microphone for this site in your browser settings, then press Record again.",
  nomic: "No microphone was found. Connect one, then press Record again.",
  save: "Could not keep the recording in this browser. Check that site data is allowed, then try again.",
} as const;

// Records the learner's voice for one Tamil text. Steps: record, listen, keep or record again.
// Clips are saved in this browser only, and "My recordings" plays them everywhere in the app.
export function RecordPad({ text, onSaved }: { text: string; onSaved?: (text: string) => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [savedUrl, setSavedUrl] = useState<string | null>(null);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const draftBlob = useRef<Blob | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const urls = useRef<string[]>([]);

  // Track object URLs so they are released when they are replaced or the pad unmounts.
  const track = (url: string) => { urls.current.push(url); return url; };
  const release = (url: string | null) => {
    if (!url) return;
    URL.revokeObjectURL(url);
    urls.current = urls.current.filter((u) => u !== url);
  };

  // Load any saved recording for this text (also when the text changes).
  useEffect(() => {
    let cancelled = false;
    getRecording(text).then((blob) => {
      if (cancelled) return;
      setSavedUrl((old) => { release(old); return blob ? track(URL.createObjectURL(blob)) : null; });
    });
    return () => { cancelled = true; };
  }, [text]);

  // Stop everything when the pad unmounts.
  useEffect(() => {
    const list = urls;
    return () => {
      stream.current?.getTracks().forEach((t) => t.stop());
      if (timer.current) clearInterval(timer.current);
      list.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const start = async () => {
    setError(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError(MESSAGES.unsupported);
      return;
    }
    setPhase("requesting");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      const name = e instanceof DOMException ? e.name : "";
      setError(name === "NotFoundError" ? MESSAGES.nomic : MESSAGES.blocked);
      setPhase("idle");
      return;
    }
    chunks.current = [];
    const rec = new MediaRecorder(stream.current);
    rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.current.push(e.data); };
    rec.onstop = () => {
      stopTimer();
      stream.current?.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
      draftBlob.current = blob;
      setDraftUrl((old) => { release(old); return track(URL.createObjectURL(blob)); });
      setPhase("review");
    };
    recorder.current = rec;
    rec.start();
    setSeconds(0);
    setPhase("recording");
    timer.current = setInterval(() => {
      setSeconds((s) => {
        if (s + 1 >= MAX_SECONDS) recorder.current?.stop();
        return s + 1;
      });
    }, 1000);
  };

  const stop = () => recorder.current?.stop();

  const keep = async () => {
    if (!draftBlob.current) return;
    try {
      await saveRecording(text, draftBlob.current);
    } catch {
      setError(MESSAGES.save);
      return;
    }
    setSavedUrl((old) => { release(old); return track(URL.createObjectURL(draftBlob.current!)); });
    setDraftUrl((old) => { release(old); return null; });
    draftBlob.current = null;
    setPhase("idle");
    onSaved?.(text);
  };

  const discard = () => {
    setDraftUrl((old) => { release(old); return null; });
    draftBlob.current = null;
    setPhase("idle");
  };

  const remove = async () => {
    await deleteRecording(text);
    setSavedUrl((old) => { release(old); return null; });
  };

  const busy = phase === "requesting" || phase === "recording";

  return (
    <div className="recorder">
      {phase === "idle" && (
        <p className="recorder-step"><strong>Step 1.</strong> Find a quiet place. Press the red button, then say the text once at normal speed.</p>
      )}
      {phase === "recording" && (
        <p className="recorder-step" role="status"><strong>Recording.</strong> Say the text now. Press Stop when you finish. It stops by itself after {MAX_SECONDS} seconds.</p>
      )}
      {phase === "review" && (
        <p className="recorder-step"><strong>Step 2.</strong> Listen to your recording. Keep it, or record again.</p>
      )}
      {phase === "requesting" && <p className="recorder-step" role="status">Asking for microphone access…</p>}

      <div className="recorder-controls">
        {phase !== "recording" ? (
          <button
            type="button"
            className="rec-button"
            aria-label={savedUrl ? "Record again" : "Record"}
            onClick={start}
            disabled={busy || phase === "review"}
          >
            <span className="rec-dot" aria-hidden="true" />
            <span>{savedUrl ? "Record again" : "Record"}</span>
          </button>
        ) : (
          <button type="button" className="rec-button is-recording" aria-label="Stop recording" onClick={stop}>
            <span className="rec-square" aria-hidden="true" />
            <span>Stop · {seconds}s</span>
          </button>
        )}
      </div>

      {error && <p className="notice" role="alert">{error}</p>}

      {phase === "review" && draftUrl && (
        <div className="recorder-review">
          <audio controls src={draftUrl} aria-label="Your new recording" />
          <div className="row">
            <button type="button" className="btn primary" onClick={keep}>Keep recording</button>
            <button type="button" className="btn" onClick={start}>Record again</button>
            <button type="button" className="btn" onClick={discard}>Discard</button>
          </div>
        </div>
      )}

      {phase !== "review" && savedUrl && (
        <div className="recorder-review">
          <p className="muted" style={{ margin: 0 }}>Saved in this browser. Used when listen is set to My recordings.</p>
          <audio controls src={savedUrl} aria-label="Saved recording" />
          <div className="row">
            <button type="button" className="btn danger" onClick={remove}>Delete my recording</button>
          </div>
        </div>
      )}

      {phase === "idle" && !savedUrl && !error && (
        <p className="muted" style={{ margin: 0 }}>No recording yet for this text.</p>
      )}
    </div>
  );
}
