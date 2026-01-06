// src/components/organisms/BlogList.jsx
import React from "react";
import { Link } from "react-router-dom";
import Card from "../molecules/Card";
import { formatDate } from "../../common/utils/formatDate";

const BlogList = ({ blogs }) => {
  return (
    <div>
      {blogs.map((b) => (
        <Card key={b.id} title={<Link to={`/blog/${b.id}`}>{b.title}</Link>}>
          <p style={{ margin: 0, color: "#6b7280" }}>{formatDate(b.date)}</p>
          <p style={{ marginTop: 8 }}>{b.content.slice(0, 100)}...</p>
        </Card>
      ))}
    </div>
  );
};

export default BlogList;
