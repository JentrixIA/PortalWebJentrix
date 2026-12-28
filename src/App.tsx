import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ScrollManager } from "./components/ScrollManager";
import { HomePage } from "./pages/HomePage";
import { TeamPage } from "./pages/TeamPage";
import { MemberPage } from "./pages/MemberPage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/equipo" element={<TeamPage />} />
          <Route path="/equipo/:slug" element={<MemberPage />} />
          <Route path="/privacidad" element={<LegalPage variant="privacy" />} />
          <Route path="/terminos" element={<LegalPage variant="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </>
  );
}
