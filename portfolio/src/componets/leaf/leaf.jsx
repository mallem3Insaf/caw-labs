// src/components/Leaf.jsx
import React from "react";
import styles from "./Leaf.module.css";

export const Leaf = ({ src, delay = 0, size = 50, left = 0 }) => {
  return (
    <img
      src={src}
      className={styles.leaf}
      style={{
        animationDelay: `${delay}s`,
        width: `${size}px`,
        left: `${left}%`,
      }}
      alt="falling leaf"
    />
  );
};
