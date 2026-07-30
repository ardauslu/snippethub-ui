import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as snippetApi from "../api/snippets";
import { getApiErrorMessage } from "../utils/errors";

export default function CreateSnippetPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const snippet = await snippetApi.createSnippet({
        title,
        description,
        code,
        language,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      });
      navigate(`/snippets/${snippet.id}`);
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, "Bir hata olustu"));
    }
  }

  return (
    <div className="page max-w-3xl">
      <section className="card p-5 sm:p-6 mb-5">
        <h1 className="section-title text-2xl">Yeni Snippet</h1>
        <p className="section-subtitle">Paylasilabilir, acik ve tekrar kullanilabilir kod parcani hazirla.</p>
      </section>

      <form className="card p-4 sm:p-5 flex flex-col gap-4" onSubmit={submit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input className="input sm:col-span-2" placeholder="Baslik" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input className="input sm:col-span-2" placeholder="Kisa aciklama" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input className="input" placeholder="Dil (java, sql...)" value={language} onChange={(e) => setLanguage(e.target.value)} required />
          <input className="input" placeholder="Etiketler (virgulle)" value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>

        <textarea
          className="input font-mono text-[13px] !py-3 min-h-[320px]"
          placeholder="Kod"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={12}
          required
        />
        {error && <p className="text-danger text-sm m-0">{error}</p>}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-xs text-muted m-0">Iyi bir snippet icin acik bir baslik ve kisa aciklama ekle.</p>
          <button type="submit" className="btn">Yayinla</button>
        </div>
      </form>
    </div>
  );
}
