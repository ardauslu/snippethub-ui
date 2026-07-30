import { useCallback, useEffect, useState } from "react";
import type { Snippet, SnippetSearchResult } from "../types";
import * as snippetApi from "../api/snippets";
import SnippetCard from "../components/SnippetCard";

export default function HomePage() {
  const [snippets, setSnippets] = useState<(Snippet | SnippetSearchResult)[]>([]);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDefault = useCallback(async () => {
    setLoading(true);
    const res = await snippetApi.listSnippets(language || undefined);
    setSnippets(res.content);
    setLoading(false);
  }, [language]);

  useEffect(() => {
    loadDefault();
  }, [loadDefault]);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return loadDefault();
    setLoading(true);
    const results = await snippetApi.searchSnippets(query);
    setSnippets(results);
    setLoading(false);
  }

  return (
    <div className="page">
      <section className="card p-5 sm:p-7 mb-5 sm:mb-6 relative overflow-hidden">
        <div className="absolute -right-14 -top-16 w-40 h-40 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-20 w-44 h-44 rounded-full bg-accentAlt/20 blur-3xl pointer-events-none" />
        <div className="relative z-[1]">
          <h1 className="section-title">Kesfet</h1>
          <p className="section-subtitle max-w-2xl">
            Kod snippet'leri, mini rehberler ve tekrar kullanilabilir cozumleri tek yerde bul.
          </p>
        </div>
      </section>

      <section className="glass rounded-2xl p-3 sm:p-4 mb-5 sm:mb-6">
        <form className="flex flex-wrap gap-2" onSubmit={search}>
          <input
            className="input flex-[2] min-w-[220px]"
            placeholder="Ara: baslik, aciklama, kod..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <input
            className="input flex-1 min-w-[160px]"
            placeholder="Dil (js, python...)"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          />
          <button type="submit" className="btn">Ara</button>
        </form>
      </section>

      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm text-muted uppercase tracking-wide m-0">Snippet listesi</h2>
        {!loading && <p className="text-muted text-xs m-0">{snippets.length} sonuc</p>}
      </div>

      {loading ? (
        <div className="card p-5">
          <p className="text-muted text-sm m-0">Yukleniyor...</p>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
          {snippets.map((s) => (
            <SnippetCard key={s.id} snippet={s} />
          ))}
          {snippets.length === 0 && (
            <div className="card p-5 col-span-full">
              <p className="text-muted text-sm m-0">Sonuc bulunamadi.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
