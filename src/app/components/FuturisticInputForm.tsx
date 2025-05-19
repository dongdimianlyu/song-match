// FuturisticInputForm: Handles user prompt input and submission with luxury/futuristic styling
import { ChangeEvent, FormEvent } from "react";

interface FuturisticInputFormProps {
  prompt: string;
  setPrompt: (v: string) => void;
  loading: boolean;
  handleSubmit: (e: FormEvent) => void;
}

export default function FuturisticInputForm({ prompt, setPrompt, loading, handleSubmit }: FuturisticInputFormProps) {
  // Handle input change
  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    setPrompt(e.target.value);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5 items-center" aria-label="Song search form">
      {/* Chrome/Glassmorphic Input */}
      <input
        type="text"
        className="w-full rounded-2xl border border-[var(--lux-accent3)] px-5 py-4 text-xl focus:outline-none focus:ring-2 focus:ring-[var(--lux-accent)] bg-white/10 dark:bg-zinc-900/60 placeholder-[var(--lux-accent3)] text-[var(--foreground)] shadow-[0_2px_16px_0_rgba(0,255,255,0.04)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] focus:scale-[1.03] focus:ring-4 focus:ring-[var(--lux-accent2)]"
        placeholder="e.g. songs that sound like autumn"
        value={prompt}
        onChange={onInputChange}
        disabled={loading}
        required
        maxLength={120}
        autoFocus
        style={{ WebkitBackdropFilter: 'blur(8px)' }}
        aria-label="Describe a vibe, mood, or reference a song"
        aria-disabled={loading}
      />
      {/* Futuristic Button */}
      <button
        type="submit"
        className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-[var(--lux-accent)] via-[var(--lux-accent2)] to-[var(--lux-accent3)] text-black font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition disabled:opacity-60 disabled:cursor-not-allowed border border-[var(--lux-accent3)] focus:ring-2 focus:ring-[var(--lux-accent)] focus:outline-none"
        disabled={loading || !prompt.trim()}
        style={{ boxShadow: '0 0 24px 0 var(--lux-accent2)' }}
        aria-busy={loading}
        aria-label="Find Songs"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin h-5 w-5 border-2 border-[var(--lux-accent)] border-t-transparent rounded-full"></span>
            Finding songs...
          </span>
        ) : (
          "Find Songs"
        )}
      </button>
    </form>
  );
} 