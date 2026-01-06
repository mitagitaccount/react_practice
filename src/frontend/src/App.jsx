// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/templates/Layout";
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import WorksPage from "./pages/WorksPage";
import WorksDetailPage from "./pages/WorksDetailPage";
import CounterPage from "./pages/CounterPage";
import CounterReduxPage from "./pages/CounterReduxPage";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailPage />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/works/:id" element={<WorksDetailPage />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="/counter_redux" element={<CounterReduxPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
