// src/pages/BlogDetailPage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { BLOGS } from "../common/data/blogs";
import { formatDate } from "../common/utils/formatDate";

const BlogDetailPage = () => {
  const { id } = useParams();
  const blog = BLOGS.find((b) => b.id === id);

  if (!blog) return <p>記事が見つかりません</p>;

  return (
    <article>
      <h2>{blog.title}</h2>
      <p style={{ color: "#6b7280" }}>{formatDate(blog.date)}</p>
      <div style={{ marginTop: 16 }}>{blog.content}</div>
    </article>
  );
};

export default BlogDetailPage;
