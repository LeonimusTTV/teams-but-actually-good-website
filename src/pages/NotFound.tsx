import { useEffect } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  // Keep this page out of search results.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    meta.dataset.notFound = "";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." path="/404" />
      <header className="page-head">
        <div className="wrap">
          <h1>This sticker fell off.</h1>
          <p>
            The page you're looking for doesn't exist. Maybe it never did, maybe
            Microsoft moved it.{" "}
            <Link to="/" style={{ fontWeight: 700, color: "var(--ink)" }}>
              Back to the sheet
            </Link>
            .
          </p>
        </div>
      </header>
    </>
  );
}
