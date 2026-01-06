// src/pages/WorksPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { WORKS } from "../common/data/works";

const WorksPage = () => {
  return (
    <>
      <h2>Works</h2>
      <ul>
        {WORKS.map((w) => (
          <li key={w.id}>
            <Link to={`/works/${w.id}`}>{w.title}</Link> - {w.summary}
          </li>
        ))}
      </ul>
    </>
  );
};

export default WorksPage;
