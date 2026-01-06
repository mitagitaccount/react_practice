// src/pages/HomePage.jsx
import React from "react";
//import Layout from "../components/templates/Layout";
import BlogList from "../components/organisms/BlogList";
import { formatDate } from "../common/utils/formatDate";

// ダミー記事データ
const blogs = [
  {
    id: "1",
    title: "React基礎",
    content: "Reactの基本的な使い方を解説...",
    date: "2025-09-01",
  },
  {
    id: "2",
    title: "React Router入門",
    content: "React Router v6 を使ったルーティング方法を紹介...",
    date: "2025-09-05",
  },
];

const HomePage = () => {
  return (
      <div>
        <h2 className="text-2xl mb-4">最新ブログ</h2>
        <BlogList blogs={blogs} />
        <div style={{ marginTop: 24, fontSize: 12, color: "#666" }}>
            <p>最終更新: {formatDate("2025-09-07")}</p>
        </div>
      </div>
  );
};

export default HomePage;
