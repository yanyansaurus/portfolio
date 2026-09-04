"use client";

import { useCallback, useEffect, useRef, ReactNode, CSSProperties, HTMLAttributes } from "react";

import "./ScrollExpand.css";

/* ── Helpers ──────────────────────────────────────────────── */

const clamp = (v: number, a: number, b: number): number =>
  v < a ? a : v > b ? b : v;

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ── Props ────────────────────────────────────────────────── */

interface ScrollExpandProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Image or video URL shown inside the frame. */
  src?: string;
  /** Whether the source is an image, video, or none (pure CSS frame). */
  mediaType?: "image" | "video" | "none";
  /** Poster frame used while a video loads. */
  poster?: string;
  /** Alt text for the image. */
  alt?: string;
  /** Headline held over the frame that lifts away as the media takes over. */
  title?: string;
  /** Sequence of titles that crossfade during the scroll. Overrides 'title'. */
  titles?: string[];
  /** Small cue shown under the resting frame that fades away on scroll. */
  scrollHint?: string;
  /** Frame width before expanding, as a percentage of the stage. */
  startWidth?: number;
  /** Frame height before expanding, as a percentage of the stage. */
  startHeight?: number;
  /** Corner radius of the resting frame, in px. */
  startRadius?: number;
  /** Corner radius once fully expanded, in px. */
  endRadius?: number;
  /** How far the media is zoomed in at rest. Eases back to 1. */
  mediaZoom?: number;
  /** Scroll length of the expansion, in multiples of the stage height. */
  scrollDistance?: number;
  /** Extra scroll the frame stays pinned at full bleed before releasing. */
  holdDistance?: number;
  /** Follow time in seconds. 0 locks the frame exactly to the scrollbar. */
  smoothing?: number;
  /** Strength of the gradient scrim that fades in to keep overlay content readable. */
  overlayScrim?: number;
  /** Drive the expansion from the page scroll instead of the component's own scroller. */
  useWindowScroll?: boolean;
  /** Enable or disable the expansion. */
  enabled?: boolean;
  /** Content that fades in over the media once it reaches full bleed. */
  children?: ReactNode;
  /** Additional class names for the container. */
  className?: string;
  /** Inline styles for the container. */
  style?: CSSProperties;
}

/* ── Stored props (mutable ref to avoid re-attaching listeners) ─ */

interface StoredProps {
  startWidth: number;
  startHeight: number;
  startRadius: number;
  endRadius: number;
  mediaZoom: number;
  scrollDistance: number;
  holdDistance: number;
  smoothing: number;
  overlayScrim: number;
  useWindowScroll: boolean;
  enabled: boolean;
}

/* ── Component ────────────────────────────────────────────── */

const ScrollExpand = ({
  src = "",
  mediaType = "image",
  poster = "",
  alt = "",
  title = "",
  titles = [],
  scrollHint = "",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  children,
  className = "",
  style,
  ...rest
}: ScrollExpandProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement | HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const propsRef = useRef<StoredProps>({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  });

  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  };

  /* ── Apply visual progress (0 → 1) ─────────────────────── */

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (titleRefs.current.length > 0) {
      const numTitles = titleRefs.current.length;
      const endScroll = 0.75; 
      const step = endScroll / numTitles;
      const fade = step * 0.3; // 30% of step is fading transition

      titleRefs.current.forEach((el, i) => {
        if (!el) return;
        
        const start = i * step;
        const end = (i + 1) * step;

        let opacity = 0;

        if (i === 0 && p <= start) {
           opacity = 1;
        } else if (p > start && p < start + fade) {
           opacity = i === 0 ? 1 : smoothstep(0, 1, (p - start) / fade);
        } else if (p >= start + fade && p <= end - fade) {
           opacity = 1;
        } else if (p > end - fade && p < end) {
           opacity = 1 - smoothstep(0, 1, (p - (end - fade)) / fade);
        } else {
           opacity = 0;
        }

        const out = smoothstep(0.4, 0.88, p);
        el.style.opacity = `${opacity}`;
        el.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
      });
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.68, 1, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
    }
  }, []);

  /* ── Scroll / resize wiring ─────────────────────────────── */

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      const w = root.clientWidth || stageH;
      stage.style.setProperty("--se-title-size", `${clamp(w * 0.075, 20, 84)}px`);
    };

    const readProgress = (): number => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  /* ── Render ─────────────────────────────────────────────── */

  const media =
    mediaType === "video" ? (
      <video
        ref={mediaRef as React.RefObject<HTMLVideoElement>}
        className="scroll-expand__media"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : mediaType === "image" ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={mediaRef as React.RefObject<HTMLImageElement>}
        className="scroll-expand__media"
        src={src}
        alt={alt}
        draggable={false}
      />
    ) : (
      <div
        ref={mediaRef as React.RefObject<HTMLDivElement>}
        className="scroll-expand__media"
        style={{
          background: "rgba(11, 26, 50, 0.3)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "2px solid rgba(22, 197, 208, 0.4)",
          boxShadow: "0 0 30px rgba(22, 197, 208, 0.15), inset 0 0 30px rgba(22, 197, 208, 0.1)",
        }}
      />
    );

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${useWindowScroll ? "" : "scroll-expand--scroller"} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            ) : null}
          </div>
          {titles && titles.length > 0 ? (
            <div className="scroll-expand__titles" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              {titles.map((t, i) => (
                <div 
                  key={i} 
                  ref={el => { titleRefs.current[i] = el; }} 
                  className="scroll-expand__title"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  {t}
                </div>
              ))}
            </div>
          ) : title ? (
            <div ref={titleRef} className="scroll-expand__title">
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint">
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;
