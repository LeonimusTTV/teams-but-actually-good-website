import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import {
  loadDownloadPage,
  loadNotFoundPage,
  loadPluginsPage,
  loadThemesPage,
  preloadSecondaryRoutes,
} from "./routes/routeModules";

const Download = lazy(loadDownloadPage);
const Plugins = lazy(loadPluginsPage);
const Themes = lazy(loadThemesPage);
const NotFound = lazy(loadNotFoundPage);

function RouteFallback() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      Loading page…
    </div>
  );
}

function App() {
  // Warm the other pages once the browser is idle, so navigation is instant.
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const preload = () => void preloadSecondaryRoutes();
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(preload, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(preload, 250);
    return () => window.clearTimeout(id);
  }, []);

  // Pages swap like a new sheet: a hard cut, no transition.
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/download" element={<Download />} />
          <Route path="/plugins" element={<Plugins />} />
          <Route path="/themes" element={<Themes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
