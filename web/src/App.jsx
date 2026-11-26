import { Route, Routes } from "react-router-dom";
import { SiteFooter, TopNav } from "./components/Shell";
import { Analytics } from "./pages/Analytics";
import { Methodology } from "./pages/Methodology";
import { Overview } from "./pages/Overview";

export default function App() {
  return (
    <>
      <TopNav />
      <main>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/methodology" element={<Methodology />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
