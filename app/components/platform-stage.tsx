"use client";

import { useEffect, useRef, useState } from "react";

const platforms = [
  { name: "Android", frame: "android" },
  { name: "iOS", frame: "ios" },
  { name: "Web", frame: "web" },
  { name: "macOS", frame: "macos" },
  { name: "Windows", frame: "windows" },
] as const;

const STEP_MS = 2600;
const bars = [38, 56, 44, 72, 60, 88, 100];

/** One app that reshapes itself for each platform, the way Flutter does. */
export function PlatformStage() {
  const [index, setIndex] = useState(1);
  const [playing, setPlaying] = useState(true);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % platforms.length),
      STEP_MS,
    );
    return () => clearInterval(timer);
  }, [playing]);

  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !stage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = stage.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    stage.current.style.setProperty("--tilt-x", `${-y * 14}deg`);
    stage.current.style.setProperty("--tilt-y", `${x * 18}deg`);
  }

  function settle() {
    stage.current?.style.setProperty("--tilt-x", "0deg");
    stage.current?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div className="stage-wrap">
      <div
        aria-hidden="true"
        className="stage"
        onPointerLeave={settle}
        onPointerMove={tilt}
        ref={stage}
      >
        <div className="orbit orbit-outer" />
        <div className="orbit orbit-inner" />
        <div className="device" data-frame={platforms[index].frame}>
          <div className="device-bar">
            <i />
            <i />
            <i />
            <b />
          </div>
          <div className="app">
            <div className="app-nav">
              <i data-on="true" />
              <i />
              <i />
              <i />
            </div>
            <div className="app-body">
              <p>Sales today</p>
              <strong>₱8,420</strong>
              <div className="app-chart">
                {bars.map((height) => (
                  <i key={height} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="app-rows">
                <span>
                  Coffee <b>₱120</b>
                </span>
                <span>
                  Rice, 5 kg <b>₱260</b>
                </span>
                <span>
                  Prepaid load <b>₱50</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="platforms">
        <div aria-label="Preview platform" role="group">
          {platforms.map((platform, position) => (
            <button
              aria-pressed={position === index}
              key={platform.name}
              onClick={() => {
                setIndex(position);
                setPlaying(false);
              }}
              type="button"
            >
              {platform.name}
            </button>
          ))}
        </div>
        <button
          aria-label={playing ? "Pause the preview" : "Play the preview"}
          className="play-button"
          onClick={() => setPlaying((value) => !value)}
          type="button"
        >
          <svg aria-hidden="true" fill="currentColor" viewBox="0 0 16 16">
            <path
              d={playing ? "M4 3h3v10H4zM9 3h3v10H9z" : "M4 2.500v11l9-5.500z"}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
