import React from "react";
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <header style={{ marginBottom: 24 }}>
        <h1>My Portfolio</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/blog">Blog</Link> |{" "}
          <Link to="/works">Works</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer style={{ marginTop: 40, color: "#6b7280" }}>
        &copy; 2025 My Portfolio
      </footer>
    </div>
  );
};

export default Layout;
