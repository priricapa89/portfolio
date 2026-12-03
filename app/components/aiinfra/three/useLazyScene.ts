import { useEffect, useRef, useState } from "react";

export interface SceneHandle {
  setVisible: (on: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Mounts a three.js scene only when its container comes near the viewport,
 * so the 3D library is never part of the initial page load. Rendering pauses
 * when the scene is off screen. If WebGL is missing, the poster stays.
 */
export function useLazyScene<T extends SceneHandle>(mount: (canvas: HTMLCanvasElement) => Promise<T>) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handle = useRef<T | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "unsupported" | "error">("idle");

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let disposed = false;
    let started = false;

    const visibility = new IntersectionObserver((entries) => {
      const on = entries.some((e) => e.isIntersecting);
      handle.current?.setVisible(on);
    });
    const ro = new ResizeObserver(() => handle.current?.resize());

    const start = () => {
      if (started) return;
      started = true;
      if (!webglAvailable()) {
        setStatus("unsupported");
        return;
      }
      setStatus("loading");
      mount(canvas)
        .then((h) => {
          if (disposed) {
            h.dispose();
            return;
          }
          handle.current = h;
          visibility.observe(wrap);
          ro.observe(wrap);
          setStatus("ready");
        })
        .catch(() => !disposed && setStatus("error"));
    };

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          near.disconnect();
          start();
        }
      },
      { rootMargin: "400px 0px" },
    );
    near.observe(wrap);

    return () => {
      disposed = true;
      near.disconnect();
      visibility.disconnect();
      ro.disconnect();
      handle.current?.dispose();
      handle.current = null;
    };
    // mount is stable for the life of the component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { wrapRef, canvasRef, handle, status };
}
