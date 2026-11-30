export default function CoverOrPlaceholder({ cover, title, className = '' }) {
  if (cover)
    return (
      <img
        src={cover}
        alt={`Cover of ${title}`}
        className={`rounded-lg shadow-2xl border-2 border-ink ${className}`}
      />
    )
  return (
    <div
      className={`aspect-[3/4] rounded-lg bg-offwhite border-2 border-dashed border-ink flex items-center justify-center text-center p-6 ${className}`}
    >
      <span className="font-display text-ink text-lg">
        {title}
        <br />
        <span className="text-sm font-body text-muted">cover coming soon</span>
      </span>
    </div>
  )
}