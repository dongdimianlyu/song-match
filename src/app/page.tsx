"use client";
import { useState } from "react";
import ChromeCard from "./components/ChromeCard";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [songs, setSongs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSongs([]);
    try {
      const res = await fetch("/api/songs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (res.ok) {
        setSongs(data.songs);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to fetch songs.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[var(--background)]">
      <ChromeCard
        prompt={prompt}
        setPrompt={setPrompt}
        loading={loading}
        error={error}
        songs={songs}
        handleSubmit={handleSubmit}
      />
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        .animate-fade-in {
          animation: fade-in 0.6s cubic-bezier(.4,0,.2,1) both;
        }
        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 24px 0 var(--lux-accent2), 0 1.5px 8px 0 rgba(255,255,255,0.08); }
          50% { box-shadow: 0 0 48px 8px var(--lux-accent), 0 1.5px 8px 0 rgba(255,255,255,0.12); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2.5s infinite;
        }
      `}</style>
    </div>
  );
}
