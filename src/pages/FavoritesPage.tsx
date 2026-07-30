import { useEffect, useState } from "react";
import type { Snippet } from "../types";
import * as engagementApi from "../api/engagement";
import * as snippetApi from "../api/snippets";
import SnippetCard from "../components/SnippetCard";

export default function FavoritesPage() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const favorites = await engagementApi.listMyFavorites();
    const details = await Promise.all(favorites.content.map((f) => snippetApi.getSnippet(f.snippetId)));
    setSnippets(details);
    setLoading(false);
  }

  return (
    <div className="page">
      <section className="card p-5 sm:p-6 mb-6">
        <h1 className="section-title text-2xl">Favorilerim</h1>
        <p className="section-subtitle">Kaydettigin snippet'lere buradan hizli ulas.</p>
      </section>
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
              <p className="text-muted text-sm m-0">Henuz favori yok.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
