"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { profile } from "@/lib/profile";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;
const POSITION_INTERPOLATION = 0.14;
const RADIUS_INTERPOLATION = 0.12;

const CONTACT_EXTERNAL = /^https?:\/\//i.test(profile.contactLink);
const CONTACT_LINK_PROPS = CONTACT_EXTERNAL
  ? { target: "_blank", rel: "noreferrer" }
  : {};
const MONOGRAM_LETTER = profile.name.trim().charAt(0).toUpperCase() || "A";

function Monogram({ letter }: { letter: string }) {
  return (
    <svg
      className="nav-monogram"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1.25"
        y="1.25"
        width="41.5"
        height="41.5"
        rx="13.5"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      <circle cx="34" cy="10" r="2" fill="currentColor" fillOpacity="0.5" />
      <text
        x="21"
        y="29.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="22"
        fontWeight="500"
        style={{
          fontFamily: "var(--font-albert), sans-serif",
          letterSpacing: "-0.06em",
        }}
      >
        {letter}
      </text>
    </svg>
  );
}

export function GlassHero() {
  const heroRef = useRef<HTMLElement>(null);
  const rawPos = useRef({ x: -999, y: -999 });
  const smoothPos = useRef({ x: -999, y: -999 });
  const currentRadius = useRef(0);
  const targetRadius = useRef(0);
  const isTouching = useRef(false);
  const activePointerId = useRef<number | null>(null);
  const frameId = useRef<number | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const renderFrame = () => {
      const positionFactor = motionPreference.matches
        ? 1
        : POSITION_INTERPOLATION;
      const radiusFactor = motionPreference.matches
        ? 1
        : RADIUS_INTERPOLATION;

      const raw = rawPos.current;
      const smooth = smoothPos.current;

      smooth.x += (raw.x - smooth.x) * positionFactor;
      smooth.y += (raw.y - smooth.y) * positionFactor;
      if (Math.abs(raw.x - smooth.x) < 0.01) smooth.x = raw.x;
      if (Math.abs(raw.y - smooth.y) < 0.01) smooth.y = raw.y;

      currentRadius.current +=
        (targetRadius.current - currentRadius.current) * radiusFactor;
      if (Math.abs(targetRadius.current - currentRadius.current) < 0.01) {
        currentRadius.current = targetRadius.current;
      }

      hero.style.setProperty("--reveal-x", `${smooth.x.toFixed(2)}px`);
      hero.style.setProperty("--reveal-y", `${smooth.y.toFixed(2)}px`);
      hero.style.setProperty(
        "--reveal-radius",
        `${currentRadius.current.toFixed(2)}px`,
      );

      frameId.current = window.requestAnimationFrame(renderFrame);
    };

    frameId.current = window.requestAnimationFrame(renderFrame);

    return () => {
      if (frameId.current !== null) {
        window.cancelAnimationFrame(frameId.current);
        frameId.current = null;
      }
    };
  }, []);

  const setPointFromEvent = (
    event: ReactPointerEvent<HTMLElement>,
    snap: boolean,
  ) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    rawPos.current.x = x;
    rawPos.current.y = y;
    if (snap) {
      smoothPos.current.x = x;
      smoothPos.current.y = y;
    }
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    setPointFromEvent(event, true);
    targetRadius.current = DESKTOP_RADIUS;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      const firstPoint = smoothPos.current.x === -999;
      setPointFromEvent(event, firstPoint);
      targetRadius.current = DESKTOP_RADIUS;
      return;
    }

    if (!isTouching.current || activePointerId.current !== event.pointerId) {
      return;
    }
    setPointFromEvent(event, false);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    targetRadius.current = 0;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    isTouching.current = true;
    activePointerId.current = event.pointerId;
    setPointFromEvent(event, true);
    targetRadius.current = MOBILE_RADIUS;
    try {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    } catch {
      // Pointer capture is optional on browsers that do not support it.
    }
  };

  const endTouchTracking = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    if (
      activePointerId.current !== null &&
      event.pointerId !== activePointerId.current
    ) {
      return;
    }
    isTouching.current = false;
    activePointerId.current = null;
    targetRadius.current = 0;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors from already-released pointers.
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="glass-hero"
      aria-label="Portfolio hero"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={endTouchTracking}
      onPointerCancel={endTouchTracking}
    >
      <div className="portrait-layer portrait-base" aria-hidden="true" />
      <div className="portrait-layer portrait-reveal" aria-hidden="true" />

      <div className="technical-layer" aria-hidden="true">
        <div className="technical-grid" />
        <div className="technical-circle" />
      </div>

      <header className="hero-text-layer">
        <div className="hero-copy">
          <h1
            className="hero-heading"
            aria-label={profile.headline.join(" ")}
          >
            {profile.headline.map((line, index) => (
              <span className="headline-line" aria-hidden="true" key={index}>
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="hero-intro-wrap">
          <p className="hero-intro">{profile.intro}</p>
          <a className="pill-button" href={profile.workLink}>
            Explore my work
          </a>
        </div>

        <p className="hero-tagline">
          {profile.tagline.map((line, index) => (
            <span className="hero-tagline-line" key={index}>
              {line}
            </span>
          ))}
        </p>
      </header>

      <nav className="hero-nav" aria-label="Primary">
        <a className="nav-brand" href="#top">
          <Monogram letter={MONOGRAM_LETTER} />
          <span className="nav-name">{profile.shortName}</span>
        </a>

        <div className="nav-links">
          {profile.nav.map((item) => (
            <a className="nav-link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="pill-button nav-cta"
          href={profile.contactLink}
          {...CONTACT_LINK_PROPS}
        >
          Let&apos;s talk
        </a>
      </nav>
    </section>
  );
}
