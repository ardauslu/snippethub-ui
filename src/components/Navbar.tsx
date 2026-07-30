import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-20 px-3 sm:px-5 py-3">
      <div className="max-w-6xl mx-auto h-14 px-3 sm:px-4 flex justify-between items-center rounded-2xl glass shadow-lg shadow-black/20">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-[15px] text-text no-underline">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-accentAlt text-bg text-sm shadow-md shadow-accent/30">
            {"</>"}
          </span>
          <span className="tracking-tight">SnippetHub</span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link to="/" className="btn-outline">Kesfet</Link>
          {user ? (
            <>
              <Link to="/favorites" className="btn-outline hidden sm:inline-flex">Favorilerim</Link>
              <Link to="/new" className="btn">+ Yeni</Link>
              <span className="text-muted text-sm px-1.5 hidden md:inline">{user.username}</span>
              <button className="btn-outline" onClick={() => { logout(); navigate("/"); }}>
                Cikis
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Giris</Link>
              <Link to="/register" className="btn">Kayit Ol</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
