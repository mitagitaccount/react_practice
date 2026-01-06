// src/pages/BlogPage.jsx
import React from "react";
import BlogList from "../components/organisms/BlogList";
import { BLOGS } from "../common/data/blogs";

const BlogPage = () => {
  return (
    <>
      <h2>ブログ一覧</h2>
      <BlogList blogs={BLOGS} />
    </>
  );
};

export default BlogPage;
