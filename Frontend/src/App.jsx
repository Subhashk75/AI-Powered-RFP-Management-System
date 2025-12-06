import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import CreateRfpPage from "./pages/CreateRfpPage.jsx"
import RfpListPage from   "./pages/RfpListPage.jsx"
import RfpDetailPage from "./pages/RfpDetailPage.jsx";
import VendorsPage from "./pages/VendorsPage.jsx";
import CompareProposalsPage from "./pages/CompareProposalsPage.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <h1>AI-Powered RFP Manager</h1>
        <nav>
          <Link to="/">RFPs</Link>
          <Link to="/rfps/new">Create RFP</Link>
          <Link to="/vendors">Vendors</Link>
        </nav>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<RfpListPage />} />
          <Route path="/rfps/new" element={<CreateRfpPage />} />
          <Route path="/rfps/:id" element={<RfpDetailPage />} />
          <Route path="/rfps/:id/compare" element={<CompareProposalsPage />} />
          <Route path="/vendors" element={<VendorsPage />} />
        </Routes>
      </main>
    </div>
  );
}
