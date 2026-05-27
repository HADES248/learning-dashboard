"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import DynamicIcon from "./DynamicIcon";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseTile({ course, index }: { course: Course; index: number }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const step = () => {
        start += 2;
        if (start <= course.progress) {
          setDisplayed(start);
          requestAnimationFrame(step);
        } else {
          setDisplayed(course.progress);
        }
      };
      requestAnimationFrame(step);
    }, 400 + index * 100);
    return () => clearTimeout(timer);
  }, [course.progress, index]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.15 + index * 0.1 }}
      whileHover={{
        scale: 1.00,
        boxShadow: "0 0 0 1px rgba(99,102,241,0.5), 0 8px 32px rgba(99,102,241,0.12)",
      }}
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "1rem",
        padding: "1.125rem",
        minHeight: "144px",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        willChange: "transform",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.2,
          background: "radial-gradient(ellipse at bottom right, rgba(99,102,241,0.2) 0%, transparent 70%)",
        }}
      />
      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div
          style={{
            padding: "0.4rem",
            borderRadius: "0.6rem",
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <DynamicIcon name={course.icon_name} size={18} />
        </div>
        <span style={{ fontSize: "0.7rem", fontFamily: "Space Mono, monospace", fontWeight: 700, color: "var(--accent)" }}>
          {displayed}%
        </span>
      </div>
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "auto" }}>
        <h2 style={{ fontSize: "0.8rem", fontWeight: 600, lineHeight: 1.4, color: "var(--text-primary)", margin: 0 }}>
          {course.title}
        </h2>
        <div
          style={{
            width: "100%",
            height: "5px",
            borderRadius: "9999px",
            overflow: "hidden",
            backgroundColor: "rgba(99,102,241,0.12)",
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1.2, delay: 0.5 + index * 0.1, ease: "easeOut" }}
            style={{
              height: "100%",
              borderRadius: "9999px",
              background: "linear-gradient(90deg, #6366f1, #818cf8)",
            }}
          />
        </div>
      </div>
    </motion.article>
  );
}