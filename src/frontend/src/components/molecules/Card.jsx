// src/components/molecules/Card.jsx
import React from "react";

/**
 * 汎用カードコンポーネント
 * props:
 *  - title: ReactNode（文字列でもリンクでもOK）
 *  - children: ReactNode（カード内のコンテンツ）
 *  - className?: 追加のクラス名（任意）
 */
const Card = ({ title, children, className = "" }) => {
  return (
    <article
      className={`card ${className}`}
      style={{
        border: "1px solid #e5e7eb",
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
        background: "#ffffff",
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
      }}
    >
      <h2 style={{ margin: 0, marginBottom: 8, fontSize: 18 }}>{title}</h2>
      <div>{children}</div>
    </article>
  );
};

export default Card;
