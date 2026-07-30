import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Snippet } from "../types";
import * as snippetApi from "../api/snippets";
import * as engagementApi from "../api/engagement";
import CommentSection from "../components/CommentSection";
import { useAuth } from "../context/AuthContext";

export default function SnippetDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    snippetApi.getSnippet(Number(id)).then(setSnippet);
    engagementApi.likeCount(Number(id)).then(setLikes);
  }, [id]);

  async function toggleLike() {
    if (!id) return;
    const count = liked ? await engagementApi.unlikeSnippet(Number(id)) : await engagementApi.likeSnippet(Number(id));
    setLikes(count);
    setLiked(!liked);
  }

  async function addToFavorites() {
    if (!id) return;
    await engagementApi.favoriteSnippet(Number(id));
    alert("Favorilere eklendi");
  }

  async function remove() {
    if (!id || !confirm("Bu snippet silinsin mi?")) return;
    await snippetApi.deleteSnippet(Number(id));
    navigate("/");
  }

  async function copyCode() {
    if (!snippet) return;
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  if (!snippet) {
    return (
      <div className="page max-w-4xl">
        <div className="card p-5">
          <p className="text-muted text-sm m-0">Yukleniyor...</p>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === snippet.authorId;

  return (
    <div className="page max-w-4xl">
      <div className="card p-5 sm:p-6">
        <div className="flex justify-between items-start gap-3">
          <h1 className="section-title text-2xl leading-snug">{snippet.title}</h1>
          <span className="lang-badge shrink-0 mt-1">{snippet.language}</span>
        </div>
        {snippet.description && <p className="text-muted text-sm sm:text-base mt-2">{snippet.description}</p>}

        <div className="flex gap-1.5 flex-wrap mt-4">
          {snippet.tags.map((tag) => (
            <span key={tag} className="tag-chip">#{tag}</span>
          ))}
        </div>
      </div>

      <div className="relative mt-4">
        <pre className="card bg-code border-border/60 p-4 sm:p-5 overflow-x-auto text-[13px] leading-relaxed font-mono">
          <code>{snippet.code}</code>
        </pre>
        <button
          onClick={copyCode}
          className="absolute top-3 right-3 btn-outline !py-1.5 !px-2.5 !text-xs bg-panel/90"
        >
          {copied ? "Kopyalandi" : "Kopyala"}
        </button>
      </div>

      <div className="flex gap-2 my-4 flex-wrap">
        <button className="btn-outline" onClick={toggleLike} disabled={!user}>
          {liked ? "♥" : "♡"} {likes}
        </button>
        <button className="btn-outline" onClick={addToFavorites} disabled={!user}>
          ★ Favorilere Ekle
        </button>
        {isOwner && (
          <button className="btn-outline btn-danger" onClick={remove}>
            Sil
          </button>
        )}
      </div>

      <div className="card p-5 sm:p-6">
        <CommentSection snippetId={snippet.id} />
      </div>
    </div>
  );
}
