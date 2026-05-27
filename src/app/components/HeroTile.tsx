"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export default function HeroTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.1 }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden rounded-xl flex flex-col justify-between"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        padding: "1.35rem",
        minHeight: "172px",
        willChange: "transform",
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at top left, rgba(99,102,241,0.3) 0%, transparent 60%)",
        }}
      />
      <div className="relative z-10">
        <p className="mb-1" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
        <h1 className="font-bold" style={{ fontSize: "1.35rem", color: "var(--text-primary)" }}>
          Welcome back, User
        </h1>
        <p className="mt-1" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          You have 3 courses in progress
        </p>
      </div>
      <div
        className="relative z-10 flex items-center self-start rounded-full mt-4"
        style={{
          gap: "0.5rem",
          padding: "0.35rem 0.85rem",
          backgroundColor: "rgba(251,146,60,0.1)",
          border: "1px solid rgba(251,146,60,0.3)",
        }}
      >
        <Flame size={15} color="#fb923c" />
        <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#fb923c" }}>14 Day Streak</span>
      </div>
    </motion.article>
  );
}