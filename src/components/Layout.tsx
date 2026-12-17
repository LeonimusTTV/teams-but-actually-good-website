import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import "./Layout.css";
import { installStickerDrag } from "../lib/drag";
import { DOCS_URL, REPO_URL } from "../lib/release";
import { preloadRoute } from "../routes/routeModules";

interface LayoutProps {
  children: React.ReactNode;
}

const pages = [
  { to: "/download", label: "Download" },
  { to: "/plugins", label: "Plugins" },
  { to: "/themes", label: "Themes" },
];

export default function Layout({ children }: LayoutProps) {
  useEffect(() => installStickerDrag(), []);

  return (
    <div className="layout">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="wrap top__inner">
          <Link to="/" className="brand" draggable={false}>
            Teams but{" "}
            <span className="brand__pill" data-drag data-loose>
              (actually)
            </span>{" "}
            good
          </Link>
          <nav className="nav" aria-label="Main">
            {pages.map((p) => (
              <NavLink
                key={p.to}
                to={p.to}
                onMouseEnter={() => preloadRoute(p.to)}
                onFocus={() => preloadRoute(p.to)}
              >
                {p.label}
              </NavLink>
            ))}
            <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
              Docs <ExternalLink aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub <ExternalLink aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main" className="main">
        {children}
      </main>

      <footer className="fine">
        <div className="wrap fine__inner">
          <p>
            © 2026 Teams but (actually) good. Not affiliated with or endorsed by
            Microsoft.
          </p>
          <nav aria-label="Footer">
            <Link to="/download">Download</Link>
            <Link to="/plugins">Plugins</Link>
            <Link to="/themes">Themes</Link>
            <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
              Docs
            </a>
            <a href={`${DOCS_URL}/faq`} target="_blank" rel="noopener noreferrer">
              FAQ
            </a>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
