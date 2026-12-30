// Renders text stored in JSON as an array of plain strings, { strong } and { chip } parts.
export default function RichText({ parts, strongClass }) {
  return parts.map((part, i) => {
    if (part.strong) return <strong key={i} className={strongClass}>{part.strong}</strong>
    if (part.chip) return <span key={i} className="keyword-chip">{part.chip}</span>
    return part
  })
}
