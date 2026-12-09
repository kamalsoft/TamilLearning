"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "recording" | "ready" | "error";

// Records the learner's voice with explicit permission (requested on the Record click).
// Nothing is uploaded; the clip lives only in this page until the page is left.
export function RecordPad() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [clipUrl, setClipUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);

  // Release the microphone and the clip only when the pad unmounts.
  const clipRef = useRef<string | null>(null);
  useEffect(() => {
    clipRef.current = clipUrl;
  }, [clipUrl]);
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
      rec.onstop = () => {
        const blob = new Blob(chunks.current, { type: rec.mimeType || "audio/webm" });
        setClipUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob); });
        stream.current?.getTracks().forEach((t) => t.stop());
        setStatus("ready");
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
        </div>
      )}
    </div>
  );
}
