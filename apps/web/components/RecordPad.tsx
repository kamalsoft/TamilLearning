"use client";

import { useEffect, useRef, useState } from "react";
import { deleteRecording, getRecording, saveRecording } from "@/lib/audio/recordings";

type Status = "idle" | "recording" | "error";

// Records the learner's voice for one Tamil text, with explicit permission (requested on the Record click).
// The clip is saved in this browser only, so "My recordings" can play it everywhere in the app.
export function RecordPad({ text }: { text: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [clipUrl, setClipUrl] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);
  const clipRef = useRef<string | null>(null);

  // Load any saved recording for this text (also when the text changes).
  useEffect(() => {
    let cancelled = false;
    getRecording(text).then((blob) => {
      if (cancelled) return;
      setClipUrl((old) => { if (old) URL.revokeObjectURL(old); return blob ? URL.createObjectURL(blob) : null; });
      setSaved(!!blob);
    });
    return () => { cancelled = true; };
  }, [text]);

  useEffect(() => { clipRef.current = clipUrl; }, [clipUrl]);
  // Release the microphone and the object URL only when the pad unmounts.
  useEffect(() => {
    return () => {
      stream.current?.getTracks().forEach((t) => t.stop());
      if (clipRef.current) URL.revokeObjectURL(clipRef.current);
    };
  }, []);

  const start = async () => {
    setError(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setError("Recording is not supported in this browser.");
      return;
    }
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const rec = new MediaRecorder(stream.current);
      rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.current.push(e.data); };
      rec.onstop = async () => {
        const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
        stream.current?.getTracks().forEach((t) => t.stop());
        setClipUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob); });
        try {
          await saveRecording(text, blob);
          setSaved(true);
        } catch {
          setError("Could not save the recording in this browser. You can still play it now.");
        }
        setStatus("idle");
      };
      recorder.current = rec;
      rec.start();
      setStatus("recording");
    } catch {
      setStatus("error");
      setError("Microphone access was not allowed. You can still listen to the reference.");
    }
  };

  const stop = () => recorder.current?.stop();

  const remove = async () => {
    await deleteRecording(text);
    setClipUrl((old) => { if (old) URL.revokeObjectURL(old); return null; });
    setSaved(false);
  };

  return (
    <div className="stack">
      <div className="row">
        {status !== "recording" ? (
          <button type="button" className="btn primary" onClick={start}>Record my voice</button>
        ) : (
          <button type="button" className="btn primary" onClick={stop}>Stop recording</button>
        )}
        {status === "recording" && <span role="status">Recording…</span>}
      </div>
      {error && <p className="notice" role="alert">{error}</p>}
      {clipUrl && (
        <div className="row">
          <audio controls src={clipUrl} aria-label="Your recording" />
          {saved && <button type="button" className="btn danger" onClick={remove}>Delete my recording</button>}
        </div>
      )}
      {saved && <p className="muted" style={{ margin: 0 }}>Saved in this browser. Used when listen is set to My recordings.</p>}
    </div>
  );
}
