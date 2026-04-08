import { BrowserRouter, Routes, Route } from "react-router-dom";
import LegalScanLanding from "./LegalScanLanding";
import LegalScanApp from "./LegalScanApp";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LegalScanLanding />} />
        <Route path="/scan" element={<LegalScanApp />} />
      </Routes>
    </BrowserRouter>
  );
}
