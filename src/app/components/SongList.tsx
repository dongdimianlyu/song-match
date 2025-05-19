// SongList: Displays a list of songs in luxury/futuristic style
interface SongListProps {
  songs: string[];
}

// SongItem: Individual song display with chrome/glassmorphic style
function SongItem({ song, index }: { song: string; index: number }) {
  return (
    <li
      className="bg-gradient-to-r from-[var(--lux-accent3)]/10 to-[var(--lux-accent)]/10 dark:from-[var(--lux-accent3)]/20 dark:to-[var(--lux-accent)]/20 rounded-2xl px-6 py-4 shadow-md text-lg font-semibold flex items-center gap-4 animate-fade-in border border-[var(--lux-accent3)] hover:scale-[1.01] transition-all duration-200 cursor-pointer group"
      style={{ animationDelay: `${index * 60}ms`, backdropFilter: 'blur(4px)' }}
      tabIndex={0}
      aria-label={`Song ${index + 1}: ${song}`}
    >
      <span className="text-[var(--lux-accent)] font-extrabold text-2xl drop-shadow group-hover:text-[var(--lux-accent2)] transition-colors duration-200">{index + 1}.</span>
      <span className="flex-1 text-[var(--foreground)] group-hover:text-[var(--lux-accent)] transition-colors duration-200">{song}</span>
      {/* Placeholder for future song details, actions, etc. */}
    </li>
  );
}

export default function SongList({ songs }: SongListProps) {
  return (
    <ul className="w-full flex flex-col gap-4 mt-2" aria-label="Song results list">
      {songs.map((song, i) => (
        <SongItem key={i} song={song} index={i} />
      ))}
    </ul>
  );
} 