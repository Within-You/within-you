"use client";

import { useEffect, useState } from "react";

export default function IntroOverlay() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 3600);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="intro-overlay">
      <div className="intro-inner">
        <div className="intro-noise" />
        <div className="intro-core" />
        <div className="intro-glow" />
        <div className="intro-title">within you</div>
      </div>
    </div>
  );
}