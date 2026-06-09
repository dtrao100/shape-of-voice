import Link from "next/link";
import VoicePlayground from "@/app/components/VoicePlayground";

export default function CartesiaExplorationPage() {
  return (
    <div className="min-h-full bg-[var(--bg-deep)] text-[var(--text-primary)]">
      <div className="border-b border-white/6 bg-[var(--bg-surface)] px-6 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link
            href="/explorations"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            ← Shape of Voice / Explorations
          </Link>
          <span className="text-xs uppercase tracking-wider text-zinc-500">
            Breaks: waveform-bars
          </span>
        </div>
      </div>
      <VoicePlayground />
    </div>
  );
}
