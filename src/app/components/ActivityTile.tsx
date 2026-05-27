"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const levels = [
  "rgba(99,102,241,0.08)",
  "rgba(99,102,241,0.25)",
  "rgba(99,102,241,0.55)",
  "rgba(99,102,241,0.9)",
];

const ACTIVITY = Array.from({ length: 35 }, (_, i) => i % 4);

export default function ActivityTile() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.2 }}
      whileHover={{ scale: 1.01 }}
      className="rounded-xl flex flex-col justify-between"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        padding: "1.125rem",
        minHeight: "172px",
        willChange: "transform",
      }}
    >
      <p
        className="font-semibold uppercase tracking-widest"
        style={{ fontSize: "0.65rem", marginBottom: "0.75rem", color: "var(--text-muted)" }}
      >
        Activity
      </p>
      <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
        {ACTIVITY.map((level, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={mounted ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ delay: 0.3 + i * 0.015 }}
            className="rounded-sm aspect-square"
            style={{ backgroundColor: levels[level] }}
          />
        ))}
      </div>
      <p style={{ fontSize: "0.7rem", marginTop: "0.6rem", color: "var(--text-muted)" }}>
        Last 5 weeks of learning activity
      </p>
    </motion.article>
  );
}