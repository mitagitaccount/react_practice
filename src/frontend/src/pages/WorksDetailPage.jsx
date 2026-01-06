// src/pages/WorksDetailPage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { WORKS } from "../common/data/works";

const WorksDetailPage = () => {
  const { id } = useParams();
  const work = WORKS.find((w) => w.id === id);

  if (!work) return <p>作品が見つかりません</p>;

  return (
    <article>
      <h2>{work.title}</h2>
      <p>{work.summary}</p>
    </article>
  );
};

export default WorksDetailPage;
