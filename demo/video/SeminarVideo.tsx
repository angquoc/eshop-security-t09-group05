// Seminar video: 1920x1080 @ 30 fps, white background, black text, TTS on every scene.
// Copy to src/<Name>/SeminarVideo.tsx next to plan.ts and the generated audioData.ts.
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Freeze,
  OffthreadVideo,
  Sequence,
  Series,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { audioManifest } from "./audioData";
import { DemoScene, Scene, TheoryScene, demoSpeedup, plan } from "./plan";

const FPS = 30;
const BUFFER = 8; // frames of silence after each narration
const CAPTION_STRIP = 112; // px reserved under a demo clip for the caption
const HEADER = "Group05 · T09 Security Testing (DAST / SAST)";
const INK = "#111111";
const MUTED = "#555555";
const ACCENT = "#1f3a93";
// The headless renderer has no system fonts: without an embedded font every text renders blank.
// Uses public/fonts/SegoeUI-*.ttf shipped with fit-video-template.
const FONT = '"Video Segoe UI", sans-serif';
let fontPromise: Promise<void> | undefined;
const loadFonts = () =>
  (fontPromise ??= Promise.all([
    new FontFace(
      "Video Segoe UI",
      `url("${staticFile("fonts/SegoeUI-Regular.ttf")}")`,
      { weight: "400 600" },
    ).load(),
    new FontFace(
      "Video Segoe UI",
      `url("${staticFile("fonts/SegoeUI-Bold.ttf")}")`,
      { weight: "700 900" },
    ).load(),
  ]).then((fonts) => fonts.forEach((f) => document.fonts.add(f))));

const useEmbeddedFont = () => {
  const [handle] = useState(() => delayRender("Loading embedded fonts"));
  useEffect(() => {
    loadFonts()
      .then(() => continueRender(handle))
      .catch(cancelRender);
  }, [handle]);
};

const audioOf = (id: string) => {
  const a = audioManifest.scenes.find((s) => s.id === id);
  if (!a)
    throw new Error(
      `No audio for scene "${id}" - run the generate-audio script`,
    );
  return a;
};

// Effective clip speed = per-scene playbackRate × the global demoSpeedup from plan.ts.
const speedOf = (s: DemoScene) => (s.playbackRate ?? 1) * demoSpeedup;
const clipFrames = (s: DemoScene) =>
  Math.round(((s.trimEnd - s.trimStart) * FPS) / speedOf(s));

const sceneFrames = (s: Scene) => {
  const voice = audioOf(s.id).durationInFrames + BUFFER;
  return s.kind === "demo" ? Math.max(clipFrames(s), voice) : voice;
};

export const seminarVideoFrames = plan.reduce(
  (sum, s) => sum + sceneFrames(s),
  0,
);

const Header: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 72,
      padding: "0 48px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: `2px solid ${INK}`,
      background: "#fff",
      fontSize: 28,
      color: INK,
      zIndex: 10,
    }}
  >
    <span style={{ fontWeight: 700 }}>{HEADER}</span>
    <span style={{ color: MUTED }}>{label}</span>
  </div>
);

// One caption line at a time, ~10 words, spread evenly over the narration.
const Caption: React.FC<{ text: string; frames: number }> = ({
  text,
  frames,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(/\s+/);
  const lines: string[] = [];
  for (let i = 0; i < words.length; i += 10)
    lines.push(words.slice(i, i + 10).join(" "));
  const idx = Math.min(
    lines.length - 1,
    Math.floor((frame / Math.max(frames, 1)) * lines.length),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 20,
        display: "flex",
        justifyContent: "center",
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: 1600,
          padding: "12px 28px",
          background: "rgba(255,255,255,0.94)",
          fontSize: 40,
          fontWeight: 600,
          color: INK,
          textAlign: "center",
        }}
      >
        {lines[idx]}
      </div>
    </div>
  );
};

const Theory: React.FC<{ s: TheoryScene }> = ({ s }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  return (
    <AbsoluteFill
      style={{ padding: "150px 160px 160px", justifyContent: "center" }}
    >
      <div
        style={{
          fontSize: 84,
          fontWeight: 800,
          color: INK,
          transform: `translateY(${(1 - titleIn) * 40}px)`,
          opacity: titleIn,
        }}
      >
        {s.title}
      </div>
      <div
        style={{
          width: 160,
          height: 8,
          background: ACCENT,
          margin: "28px 0 48px",
        }}
      />
      {s.bullets.map((b, i) => {
        const p = spring({
          frame: frame - 15 - i * 20,
          fps,
          config: { damping: 14, stiffness: 100 },
        });
        return (
          <div
            key={b}
            style={{
              fontSize: 52,
              color: INK,
              margin: "14px 0",
              opacity: p,
              transform: `translateX(${(1 - p) * -60}px)`,
            }}
          >
            <span style={{ color: ACCENT, fontWeight: 800 }}>▸ </span>
            {b}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Demo: React.FC<{ s: DemoScene }> = ({ s }) => {
  const frame = useCurrentFrame();
  const clip = clipFrames(s);
  const video = (
    <OffthreadVideo
      src={staticFile(s.clip)}
      muted
      trimBefore={Math.round(s.trimStart * FPS)}
      trimAfter={Math.round(s.trimEnd * FPS)}
      playbackRate={speedOf(s)}
      style={{ width: "100%", height: "100%", objectFit: "contain" }}
    />
  );
  const titleOpacity = interpolate(frame, [0, 10, 75, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ paddingTop: 72, background: "#fff" }}>
      {/* Leave a strip at the bottom for the caption so it never covers the recording. */}
      <AbsoluteFill
        style={{ top: 72, height: `calc(100% - ${72 + CAPTION_STRIP}px)` }}
      >
        <Sequence durationInFrames={clip}>{video}</Sequence>
        <Sequence from={clip}>
          <Freeze frame={clip - 1}>{video}</Freeze>
        </Sequence>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 48,
          padding: "10px 22px",
          background: INK,
          color: "#fff",
          fontSize: 32,
          fontWeight: 700,
          borderRadius: 8,
          opacity: titleOpacity,
        }}
      >
        {s.title}
      </div>
    </AbsoluteFill>
  );
};

export const SeminarVideo: React.FC = () => {
  useEmbeddedFont();
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT }}>
      <Series>
        {plan.map((s) => {
          const a = audioOf(s.id);
          return (
            <Series.Sequence key={s.id} durationInFrames={sceneFrames(s)}>
              <Header
                label={s.kind === "demo" ? "Screen recording" : "Concept"}
              />
              {s.kind === "theory" ? <Theory s={s} /> : <Demo s={s} />}
              <Audio src={staticFile(a.audioPath)} />
              <Caption text={s.narration} frames={a.durationInFrames} />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
