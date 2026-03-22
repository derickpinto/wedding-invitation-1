type MusicControlProps = {
    muted: boolean
    onToggle: () => void
    musicOn: string
    musicOff: string
    disabled?: boolean
}

export function MusicControl({
    muted,
    onToggle,
    musicOn,
    musicOff,
    disabled = false,
}: MusicControlProps) {
    return (
        <button
            type="button"
            onClick={onToggle}
            disabled={disabled}
            className="fixed bottom-4 right-4 z-50 rounded-full border border-amber-300/60 bg-stone-900/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-amber-100 shadow-glow transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60"
            aria-label={muted ? musicOn : musicOff}
            aria-pressed={!muted}
        >
            {muted ? `♪ ${musicOn}` : `♫ ${musicOff}`}
        </button>
    )
}
