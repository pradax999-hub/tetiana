import { useEffect, useRef, useState } from "react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4";

const MAX_CAPTURE_WIDTH = 960;
const MAX_FRAMES = 240;
const FPS = 30;
const INTERVAL = 1000 / FPS;

type RVFCVideo = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: (now: number, meta: unknown) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

/**
 * Plays the source clip once while capturing every frame into off-screen
 * canvases, then swaps to a display canvas that ping-pongs (boomerangs)
 * forward → reverse forever at 30fps.
 */
export default function BoomerangVideoBg({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [noCors, setNoCors] = useState(false);
  const [loopFallback, setLoopFallback] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  // ---------- capture pass ----------
  useEffect(() => {
    if (ready) return;
    const video = videoRef.current as RVFCVideo | null;
    if (!video) return;

    let cancelled = false;
    let rafId = 0;
    let rvfcId = 0;
    const captured: string[] = [];
    const captureCanvas = document.createElement("canvas");
    const ctx = captureCanvas.getContext("2d");
    let sized = false;
    let lastTime = -1;
    let stride = 1;
    let counter = 0;
    // On phones keep fewer/lighter frames so the ping-pong never blows memory.
    const maxFrames = mobile ? 140 : MAX_FRAMES;
    const captureWidth = mobile ? 720 : MAX_CAPTURE_WIDTH;

    const decimate = () => {
      for (let i = captured.length - 1; i >= 0; i--) {
        if (i % 2 !== 0) captured.splice(i, 1);
      }
    };

    const schedule = () => {
      if (cancelled) return;
      const rvfc = video.requestVideoFrameCallback;
      if (typeof rvfc === "function") {
        rvfcId = rvfc.call(video, grab);
      } else {
        rafId = requestAnimationFrame(grab);
      }
    };

    const grab = () => {
      if (cancelled) return;
      if (!ctx || video.readyState < 2 || !video.videoWidth) {
        schedule();
        return;
      }
      if (!sized) {
        const w = Math.min(captureWidth, video.videoWidth);
        const h = Math.round((w * video.videoHeight) / video.videoWidth);
        captureCanvas.width = w;
        captureCanvas.height = h;
        sized = true;
      }
      const t = video.currentTime;
      // dedupe by currentTime (and never capture faster than ~45fps)
      if (t - lastTime >= 1 / 45) {
        lastTime = t;
        try {
          ctx.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
          const url = captureCanvas.toDataURL("image/jpeg", mobile ? 0.68 : 0.72);
          if (counter % stride === 0) captured.push(url);
          counter += 1;
          if (captured.length > maxFrames) {
            decimate();
            stride *= 2;
          }
        } catch {
          // canvas tainted (CORS) — fall back to a natively looping video
          cancelled = true;
          setLoopFallback(true);
          return;
        }
      }
      schedule();
    };

    const stopCapture = () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (rvfcId && video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(rvfcId);
    };

    const finish = async () => {
      stopCapture();
      if (!captured.length) {
        setFailed(true);
        return;
      }
      const imgs = await Promise.all(
        captured.map(
          (src) =>
            new Promise<HTMLImageElement>((resolve) => {
              const img = new Image();
              img.onload = () => resolve(img);
              img.onerror = () => resolve(img);
              img.src = src;
            }),
        ),
      );
      const usable = imgs.filter((i) => i.naturalWidth > 0);
      if (!usable.length) {
        setFailed(true);
        return;
      }
      setFrames(usable);
      setReady(true);
    };

    const onLoaded = () => {
      schedule();
      video.play().catch(() => {
        /* autoplay blocked — nothing to capture */
      });
    };

    const onError = () => {
      if (!noCors) {
        // Some CDNs refuse the CORS preflight: retry once without crossOrigin.
        setNoCors(true);
        return;
      }
      setFailed(true);
    };

    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("ended", finish);
    video.addEventListener("error", onError);

    if (video.readyState >= 2) onLoaded();

    return () => {
      stopCapture();
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, noCors, mobile]);

  // ---------- boomerang playback ----------
  useEffect(() => {
    if (!ready || !frames.length) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = frames[0].naturalWidth;
    canvas.height = frames[0].naturalHeight;

    let index = 0;
    let dir = 1;
    let last = 0;
    let raf = 0;

    const step = (ts: number) => {
      raf = requestAnimationFrame(step);
      if (ts - last < INTERVAL) return;
      last = ts;
      const img = frames[index];
      if (img && img.naturalWidth) {
        if (canvas.width !== img.naturalWidth) {
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
        }
        ctx.drawImage(img, 0, 0);
      }
      index += dir;
      if (index >= frames.length - 1) {
        index = frames.length - 1;
        dir = -1;
      } else if (index <= 0) {
        index = 0;
        dir = 1;
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [ready, frames]);

  return (
    <div className={`absolute inset-0 z-0 scale-[1.15] origin-top overflow-hidden ${className}`}>
      <video
        key={noCors ? "nocors" : "cors"}
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        loop={loopFallback}
        {...(noCors ? {} : { crossOrigin: "anonymous" })}
        className="w-full h-full object-cover object-top"
        style={{ display: ready ? "none" : "block" }}
      />
      {ready && !failed && (
        <canvas ref={canvasRef} className="w-full h-full object-cover object-top" />
      )}
    </div>
  );
}
