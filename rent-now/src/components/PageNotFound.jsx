// src/pages/NotFound.jsx
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "404 • Page Not Found";
  }, []);

  return (
    <div className="nf-root">
      <style>{`
        :root{
          --bg: #fff9f0;
          --fg: #fffaf4;
          --card: rgba(255,255,255,0.65);
          --text: #4a2c00;
          --muted: #7a5d3a;
          --primary: #ff8800;
          --primary-2: #ffbb33;
          --ring: rgba(255,136,0,0.25);
          --shadow: rgba(0,0,0,0.15);
          --border: rgba(0,0,0,0.08);
        }

        .nf-root{
          min-height:100dvh;
          display:grid;
          place-items:center;
          background:
            radial-gradient(1200px 600px at 10% 10%, rgba(255,136,0,0.18), transparent 55%),
            radial-gradient(1000px 600px at 90% 20%, rgba(255,187,51,0.18), transparent 55%),
            linear-gradient(180deg, var(--bg), #ffe8c2 60%);
          padding: 32px 16px;
          overflow:hidden;
        }

        .nf-card{
          position:relative;
          width:min(820px, 92vw);
          border-radius:28px;
          padding: clamp(20px, 4vw, 44px);
          backdrop-filter: blur(14px);
          background: var(--card);
          box-shadow:
            0 20px 60px var(--shadow),
            inset 0 0 0 1px var(--border);
          display:grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: clamp(16px, 3vw, 36px);
          align-items:center;
        }

        @media (max-width: 820px){
          .nf-card{ grid-template-columns: 1fr; }
        }

        .nf-blob{
          position:absolute;
          inset:-2px;
          pointer-events:none;
          border-radius: inherit;
          background: conic-gradient(from 0deg, var(--ring), transparent 35%, transparent 65%, var(--ring));
          mask: radial-gradient(120% 140% at 50% 0%, black 35%, transparent 60%);
          opacity:.35;
          filter: blur(28px);
          animation: spin 14s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .nf-left h1{
          margin:0;
          line-height:1;
          font-size: clamp(64px, 12vw, 140px);
          letter-spacing: -2px;
          background: linear-gradient(90deg, var(--primary), var(--primary-2));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 6px 12px rgba(0,0,0,.15));
        }

        .nf-sub{
          margin-top: 6px;
          font-size: clamp(18px, 2.2vw, 22px);
          color: var(--text);
          font-weight: 700;
        }

        .nf-desc{
          margin-top: 10px;
          color: var(--muted);
          font-size: clamp(14px, 1.8vw, 16px);
          line-height:1.6;
        }

        .nf-actions{
          display:flex;
          gap:12px;
          flex-wrap:wrap;
          margin-top: 18px;
        }

        .nf-btn{
          appearance:none;
          border:none;
          border-radius:14px;
          padding:12px 18px;
          font-size:15px;
          font-weight:700;
          cursor:pointer;
          transition: transform .12s ease, box-shadow .12s ease;
          box-shadow: 0 6px 14px var(--shadow);
          display:inline-flex;
          align-items:center;
          gap:10px;
          text-decoration:none;
        }

        .nf-btn.primary{
          background: linear-gradient(90deg, var(--primary), var(--primary-2));
          color: white;
        }
        .nf-btn.ghost{
          background: transparent;
          color: var(--text);
          box-shadow: inset 0 0 0 1px var(--border);
        }
        .nf-btn:hover{ transform: translateY(-1px); }
        .nf-btn:active{ transform: translateY(0); }

        .nf-right{
          position:relative;
          aspect-ratio: 4/3;
          width:100%;
          display:grid;
          place-items:center;
        }

        .nf-scene{
          width:100%;
          height:100%;
          border-radius:22px;
          overflow:hidden;
          background: radial-gradient(120% 100% at 50% 60%, rgba(255,255,255,.06), transparent 60%);
          box-shadow: inset 0 0 0 1px var(--border);
          position:relative;
          isolation:isolate;
        }

        .nf-orb{
          position:absolute;
          width:180px; height:180px;
          border-radius:50%;
          background: radial-gradient(circle at 35% 35%, white 0%, rgba(255,255,255,.75) 9%, rgba(255,255,255,.25) 38%, rgba(255,255,255,0) 62%), 
                      linear-gradient(120deg, var(--primary), var(--primary-2));
          filter: blur(0.2px) drop-shadow(0 10px 20px var(--shadow));
          animation: float 8s ease-in-out infinite;
          opacity:.9;
        }
        .nf-orb.small{ width:100px; height:100px; animation-duration: 10s; opacity:.8; }
        .nf-orb.tiny{ width:60px; height:60px; animation-duration: 12s; opacity:.7; }
        @keyframes float{
          0% { transform: translate(-10%, 6%) }
          50% { transform: translate(12%, -8%) }
          100% { transform: translate(-10%, 6%) }
        }

        .nf-wave{
          position:absolute;
          inset:auto 0 0 0;
          height:42%;
          background:
            radial-gradient(90% 100% at 50% -10%, rgba(255,255,255,.18), transparent 70%),
            linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,0));
          mask: linear-gradient(180deg, black 45%, transparent 80%);
        }
      `}</style>

      <div className="nf-card" role="region" aria-label="404 Page Not Found">
        <span className="nf-blob" aria-hidden="true" />
        <div className="nf-left">
          <h1>404</h1>
          <div className="nf-sub">Page not found</div>
          <p className="nf-desc">
            The link you followed may be broken or the page may have been removed.
          </p>

          <div className="nf-actions">
            <Link to="/" className="nf-btn primary" aria-label="Go to Home">
              ⟵ Go Home
            </Link>
            <button
              className="nf-btn ghost"
              onClick={() => navigate(-1)}
              aria-label="Go back"
            >
              ← Back
            </button>
          </div>
        </div>

        <div className="nf-right" aria-hidden="true">
          <div className="nf-scene">
            <div className="nf-orb" style={{ top: "14%", left: "12%" }} />
            <div className="nf-orb small" style={{ top: "38%", right: "8%" }} />
            <div className="nf-orb tiny" style={{ bottom: "12%", left: "28%" }} />
            <div className="nf-wave" />
          </div>
        </div>
      </div>
    </div>
  );
}
