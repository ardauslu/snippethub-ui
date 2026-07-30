import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../utils/errors";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
      navigate("/");
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, "Giris basarisiz"));
    }
  }

  return (
    <div className="page-narrow">
      <div className="card p-5 sm:p-6">
        <h1 className="section-title text-2xl mb-1">Giris Yap</h1>
        <p className="text-muted text-sm mb-4">Hesabina baglanip snippet'lerini yonet.</p>
        <form className="flex flex-col gap-3" onSubmit={submit}>
          <input className="input" placeholder="Kullanici adi" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="input" placeholder="Sifre" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-danger text-sm m-0">{error}</p>}
          <button type="submit" className="btn mt-1">Giris</button>
        </form>
      </div>
      <p className="mt-4 text-muted text-sm text-center">
        Hesabin yok mu? <Link to="/register" className="text-accent hover:underline">Kayit ol</Link>
      </p>
    </div>
  );
}
