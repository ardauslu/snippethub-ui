import { useEffect, useState } from "react";
import type { Comment } from "../types";
import * as engagementApi from "../api/engagement";
import { useAuth } from "../context/AuthContext";

export default function CommentSection({ snippetId }: { snippetId: number }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [body, setBody] = useState("");

  useEffect(() => {
    engagementApi.listComments(snippetId).then((res) => setComments(res.content));
  }, [snippetId]);

  async function submit() {
    if (!body.trim()) return;
    const comment = await engagementApi.addComment(snippetId, body);
    setComments((prev) => [comment, ...prev]);
    setBody("");
  }

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <h4 className="text-sm font-semibold mb-3 text-muted uppercase tracking-wide">
        Yorumlar {comments.length > 0 && `(${comments.length})`}
      </h4>
      {user && (
        <div className="card p-3 mb-3.5">
          <div className="flex gap-2">
            <textarea
              className="input !py-2 min-h-[42px]"
              rows={1}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Yorum yaz..."
            />
            <button className="btn shrink-0" onClick={submit}>Gonder</button>
          </div>
        </div>
      )}
      {!user && (
        <p className="text-muted text-sm mb-3">Yorum yazmak icin giris yapmalisin.</p>
      )}
      <ul className="list-none p-0 flex flex-col gap-2">
        {comments.map((c) => (
          <li key={c.id} className="glass py-2.5 px-3.5 rounded-lg text-sm">
            <span className="text-accent font-medium">#{c.userId}</span>{" "}
            <span className="text-text/90">{c.body}</span>
          </li>
        ))}
        {comments.length === 0 && (
          <li className="text-muted text-sm">Henuz yorum yok.</li>
        )}
      </ul>
    </div>
  );
}
