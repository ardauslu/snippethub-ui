import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../utils/errors";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await register(username, email, password, displayName);
      navigate("/");
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, "Kayit basarisiz"));
    }
  }

  return (
    <div className="page-narrow">
      <div className="card p-5 sm:p-6">
        <h1 className="section-title text-2xl mb-1">Kayit Ol</h1>
        <p className="text-muted text-sm mb-4">Topluluga katil ve kendi snippet koleksiyonunu olustur.</p>
        <form className="flex flex-col gap-3" onSubmit={submit}>
          <input className="input" placeholder="Kullanici adi" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="input" placeholder="E-posta" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="input" placeholder="Goruntu adi (opsiyonel)" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          <input className="input" placeholder="Sifre" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-danger text-sm m-0">{error}</p>}
          <button type="submit" className="btn mt-1">Kayit Ol</button>
        </form>
      </div>
      <p className="mt-4 text-muted text-sm text-center">
        Zaten hesabin var mi? <Link to="/login" className="text-accent hover:underline">Giris yap</Link>
      </p>
    </div>
  );
}
