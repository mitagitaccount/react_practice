import React from "react";

export default function CounterDisplay({ count }) {
  return (
    <div
      style={{
        fontSize: "2rem",
        fontWeight: "bold",
        marginBottom: "1rem",
      }}
    >
      {count}
    </div>
  );
}
