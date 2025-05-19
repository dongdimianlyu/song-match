import AIIcon from "./AIIcon";
import FuturisticInputForm from "./FuturisticInputForm";
import SongList from "./SongList";

// Decorative chrome line component
function ChromeLine() {
  return (
    <div className="w-full h-1 bg-gradient-to-r from-[var(--lux-accent3)] via-[var(--lux-accent)] to-transparent rounded-full opacity-60 animate-chrome-line mb-4" />
  );
}

// Decorative background shape
function ChromeShape() {
  return (
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[var(--lux-accent2)]/30 to-transparent rounded-full blur-2xl z-0 animate-pulse-slow" />
  );
}

interface ChromeCardProps {
  prompt: string;
  setPrompt: (v: string) => void;
  loading: boolean;
  error: string;
  songs: string[];
  handleSubmit: (e: React.FormEvent) => void;
}

export default function ChromeCard({
  prompt,
  setPrompt,
  loading,
  error,
  songs,
  handleSubmit,
}: ChromeCardProps) {
  return (
    <div className="relative w-full max-w-2xl bg-[var(--lux-card-bg)] rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-10 border overflow-hidden" style={{ border: 'var(--lux-border)', boxShadow: '0 8px 40px 0 rgba(0,255,255,0.10), 0 1.5px 8px 0 rgba(255,255,255,0.08)' }}>
      <ChromeShape />
      <div className="flex flex-col items-center gap-2 w-full z-10">
        <div className="flex items-center gap-3 mb-2">
          <AIIcon />
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-[var(--lux-accent)] via-[var(--lux-accent2)] to-[var(--lux-accent3)] bg-clip-text text-transparent drop-shadow-[0_2px_16px_var(--lux-accent2)] tracking-tight">SongMatch</h1>
        </div>
        <p className="text-center text-[var(--lux-accent3)] text-lg font-medium tracking-wide max-w-xl">Describe a vibe, mood, or reference a song. Get 10 matching songs powered by <span className='font-bold text-[var(--lux-accent)]'>AI</span>.</p>
      </div>
      <ChromeLine />
      <FuturisticInputForm
        prompt={prompt}
        setPrompt={setPrompt}
        loading={loading}
        handleSubmit={handleSubmit}
      />
      {error && <div className="text-red-400 text-center font-semibold animate-pulse drop-shadow-lg z-10">{error}</div>}
      <SongList songs={songs} />
      <style jsx global>{`
        @keyframes chrome-line {
          0% { opacity: 0.5; transform: translateX(-20px) scaleX(0.95); }
          50% { opacity: 1; transform: translateX(10px) scaleX(1.05); }
          100% { opacity: 0.5; transform: translateX(-20px) scaleX(0.95); }
        }
        .animate-chrome-line {
          animation: chrome-line 3s infinite cubic-bezier(.4,0,.2,1);
        }
      `}</style>
    </div>
  );
} 