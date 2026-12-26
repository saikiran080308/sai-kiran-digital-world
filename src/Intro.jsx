import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./intro.css";

const KEY = "skdw-intro-seen";

function shouldPlay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  try { return !sessionStorage.getItem(KEY); } catch { return true; }
}

export default function Intro() {
  const [show, setShow] = useState(shouldPlay);
  const [leaving, setLeaving] = useState(false);
  const [muted, setMuted] = useState(true);
  const video = useRef(null);
  const watchdog = useRef(0);

  const finish = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked */ }
    setLeaving(true);
    setTimeout(() => setShow(false), 700);
  }, []);

  // Leave the intro if the video stops making progress (slow network, blocked autoplay)
  const arm = useCallback(() => {
    clearTimeout(watchdog.current);
    watchdog.current = setTimeout(finish, 5000);
  }, [finish]);

  useEffect(() => {
    if (!show) return;
    const overflow = document.body.style.overflow;
    const root = document.getElementById("root");
    document.body.style.overflow = "hidden";
    root?.setAttribute("inert", "");
    const v = video.current;
    v.muted = true;
    v.play().catch(finish);
    arm();
    return () => {
      clearTimeout(watchdog.current);
      document.body.style.overflow = overflow;
      root?.removeAttribute("inert");
    };
  }, [show, arm, finish]);

  if (!show) return null;
  return createPortal(
    <div className={`intro${leaving ? " intro--out" : ""}`} role="dialog" aria-label="Intro video">
      <video ref={video} src="/intro/intro.mp4" poster="/intro/poster.jpg" muted playsInline
        preload="auto" onTimeUpdate={arm} onEnded={finish} onError={finish} />
      <div className="intro__actions">
        <button type="button" onClick={() => { video.current.muted = !muted; setMuted(!muted); }}>
          {muted ? "Sound on" : "Sound off"}
        </button>
        <button type="button" onClick={finish}>Skip intro</button>
      </div>
    </div>,
    document.body
  );
}
