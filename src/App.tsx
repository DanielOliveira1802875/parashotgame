import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SiteFrame } from "./components/site-frame";
import { GamePage } from "./pages/game-page";
import { HomePage } from "./pages/home-page";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <SiteFrame>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jogos/:slug" element={<GamePage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </SiteFrame>
    </HashRouter>
  );
}
