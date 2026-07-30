import { Link } from "react-router-dom";
import type { Snippet, SnippetSearchResult } from "../types";

export default function SnippetCard({ snippet }: { snippet: Snippet | SnippetSearchResult }) {
  return (
    <Link
      to={`/snippets/${snippet.id}`}
      className="group card flex flex-col p-4 text-text no-underline overflow-hidden
        transition-all duration-200 hover:border-accent/50 hover:shadow-xl hover:shadow-black/35 hover:-translate-y-1"
    >
      <div className="flex justify-between items-start gap-2">
        <h3 className="text-sm sm:text-[15px] font-semibold m-0 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
          {snippet.title}
        </h3>
        <span className="lang-badge shrink-0 mt-0.5">{snippet.language}</span>
      </div>
      {snippet.description && (
        <p className="text-muted text-xs mt-1.5 line-clamp-2 min-h-8">{snippet.description}</p>
      )}
      <pre className="bg-code border border-border/60 rounded-lg p-2.5 overflow-hidden text-[11.5px] leading-snug font-mono mt-3 h-24">
        <code className="line-clamp-5">{snippet.code.slice(0, 220)}</code>
      </pre>
      <div className="flex gap-1 flex-wrap mt-3">
        {snippet.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="tag-chip">#{tag}</span>
        ))}
      </div>
    </Link>
  );
}
