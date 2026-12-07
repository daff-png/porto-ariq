"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [stage, setStage] = useState("loading");

  useEffect(() => {
    if (
      window.location.hash ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setStage("done");
      return;
    }

    let active = true;
    const portrait = document.querySelector(".portrait .zoom img");
    const minTime = setTimeoutAfter(420);
    const deadline = setTimeoutAfter(1500);

    Promise.race([
      Promise.allSettled([
        document.fonts.ready,
        portrait?.decode(),
        minTime.promise,
      ]),
      deadline.promise,
    ]).then(() => {
      if (active) setStage("leaving");
    });
    return () => {
      active = false;
      clearTimeout(minTime.timer);
      clearTimeout(deadline.timer);
    };
  }, []);

  if (stage === "done") return null;
  return (
    <div
      className={`loading-screen ${stage}`}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "curtain-exit") setStage("done");
      }}
    >
      <div className="loading-mark">
        <img src="/monogram.svg" alt="" width="64" height="64" />
        <span />
      </div>
    </div>
  );
}

function setTimeoutAfter(ms) {
  let timer;
  const promise = new Promise((resolve) => {
    timer = setTimeout(resolve, ms);
  });
  return { timer, promise };
}
