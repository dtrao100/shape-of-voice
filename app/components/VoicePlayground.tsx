"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Mic2,
  Sparkles,
  Volume2,
  Settings2,
  ChevronDown,
  Loader2,
  Play,
  Pause,
} from "lucide-react";
import { useCallback, useState } from "react";
import AudioVisualizer from "./AudioVisualizer";

type PlaygroundState = "idle" | "generating" | "playing";

const DEFAULT_TEXT =
  "The future of voice is here. Cartesia delivers ultra-realistic speech synthesis with unmatched latency and expressiveness.";

const VOICES = [
  { id: "sonic-english", label: "Sonic · English" },
  { id: "sonic-multilingual", label: "Sonic · Multilingual" },
  { id: "sonic-turbo", label: "Sonic · Turbo" },
];

export default function VoicePlayground() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [state, setState] = useState<PlaygroundState>("idle");
  const [selectedVoice, setSelectedVoice] = useState(VOICES[0].id);
  const [showVoiceMenu, setShowVoiceMenu] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!text.trim() || state === "generating") return;

    setState("generating");
    await new Promise((r) => setTimeout(r, 2200));
    setState("playing");
    await new Promise((r) => setTimeout(r, 3500));
    setState("idle");
  }, [text, state]);

  const togglePlayback = () => {
    if (state === "playing") setState("idle");
    else if (state === "idle" && text.trim()) setState("playing");
  };

  const isGenerating = state === "generating";
  const isPlaying = state === "playing";
  const canGenerate = text.trim().length > 0 && !isGenerating;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full opacity-40 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(45, 212, 191, 0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-1/4 bottom-0 h-[500px] w-[500px] rounded-full opacity-30 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(129, 140, 248, 0.1) 0%, transparent 70%)",
          }}
        />
        <div className="grain absolute inset-0" />
      </div>

      {/* Header */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(45,212,191,0.15), rgba(129,140,248,0.1))",
              border: "1px solid rgba(45, 212, 191, 0.2)",
            }}
          >
            <Mic2 className="h-4 w-4 text-teal-400" strokeWidth={1.75} />
          </div>
          <div>
            <h1
              className="text-lg font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Cartesia
            </h1>
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Voice Playground
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.06] hover:text-zinc-200"
          aria-label="Settings"
        >
          <Settings2 className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </motion.header>

      {/* Main content */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-6 pb-12 pt-4 sm:gap-10 sm:px-10">
        {/* Visualizer */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <AudioVisualizer state={state} />

          <AnimatePresence mode="wait">
            <motion.p
              key={state}
              className="mt-4 text-center text-xs tracking-wide text-zinc-500"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {state === "idle" && "Ready to synthesize"}
              {state === "generating" && "Generating voice…"}
              {state === "playing" && "Playing audio"}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Input panel */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="overflow-hidden rounded-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid var(--border-subtle)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.02) inset, 0 24px 48px -12px rgba(0,0,0,0.5)",
            }}
          >
            <div className="flex items-center gap-2 border-b border-white/[0.04] px-4 py-3">
              <Sparkles className="h-3.5 w-3.5 text-teal-400/70" strokeWidth={1.75} />
              <span className="text-xs font-medium text-zinc-400">Script</span>
              <span className="ml-auto text-[11px] tabular-nums text-zinc-600">
                {text.length} chars
              </span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to convert to speech…"
              rows={4}
              className="w-full resize-none bg-transparent px-4 py-4 text-[15px] leading-relaxed text-zinc-200 placeholder:text-zinc-600 focus:outline-none"
              disabled={isGenerating}
            />
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          className="flex w-full flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Voice selector */}
          <div className="relative sm:flex-1">
            <button
              type="button"
              onClick={() => setShowVoiceMenu((v) => !v)}
              className="flex w-full items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-left text-sm text-zinc-300 transition-colors hover:border-white/10 hover:bg-white/[0.05]"
            >
              <Volume2 className="h-4 w-4 shrink-0 text-zinc-500" strokeWidth={1.75} />
              <span className="flex-1 truncate">
                {VOICES.find((v) => v.id === selectedVoice)?.label}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${showVoiceMenu ? "rotate-180" : ""}`}
                strokeWidth={1.75}
              />
            </button>

            <AnimatePresence>
              {showVoiceMenu && (
                <motion.ul
                  className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[#12121a]/95 backdrop-blur-xl"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  {VOICES.map((voice) => (
                    <li key={voice.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVoice(voice.id);
                          setShowVoiceMenu(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.05] ${
                          selectedVoice === voice.id
                            ? "text-teal-400"
                            : "text-zinc-400"
                        }`}
                      >
                        {voice.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Playback toggle (when audio exists) */}
          {(isPlaying || state === "idle") && (
            <motion.button
              type="button"
              onClick={togglePlayback}
              className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.06] hover:text-zinc-200"
              whileTap={{ scale: 0.95 }}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={1.75} />
              )}
            </motion.button>
          )}

          {/* Generate button */}
          <motion.button
            type="button"
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="group relative flex h-[46px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 text-sm font-medium text-zinc-950 transition-all disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-[200px]"
            style={{
              background: canGenerate
                ? "linear-gradient(135deg, #2dd4bf 0%, #14b8a6 50%, #0d9488 100%)"
                : "linear-gradient(135deg, #3f3f46, #27272a)",
              boxShadow: canGenerate
                ? "0 0 24px rgba(45, 212, 191, 0.25), 0 1px 0 rgba(255,255,255,0.15) inset"
                : "none",
            }}
            whileHover={canGenerate ? { scale: 1.02 } : {}}
            whileTap={canGenerate ? { scale: 0.98 } : {}}
          >
            {canGenerate && (
              <motion.div
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%)",
                  backgroundSize: "200% auto",
                }}
                animate={{ backgroundPosition: ["200% center", "-200% center"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            )}

            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                <span>Generating…</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" strokeWidth={2} />
                <span>Generate Voice</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        className="relative z-10 px-6 py-4 text-center text-[11px] text-zinc-600 sm:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        Powered by Cartesia Sonic · Ultra-low latency TTS
      </motion.footer>
    </div>
  );
}
