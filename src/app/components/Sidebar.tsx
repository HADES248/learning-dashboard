"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, BarChart2, Settings, User, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { id: "courses", label: "Courses", icon: BookOpen, href: "/" },
  { id: "progress", label: "Progress", icon: BarChart2, href: "/progress" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.nav
      animate={{ width: collapsed ? 58 : 198 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative hidden md:flex flex-col shrink-0 border-r gap-2"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border)",
        overflow: "hidden",
        paddingTop: "1.35rem",
        paddingBottom: "1.35rem",
        paddingLeft: "0.675rem",
        paddingRight: "0.675rem",
      }}
    >
      <div className="flex items-center justify-between px-1 mb-5">
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontWeight: 700,
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontFamily: "Space Mono, monospace",
              }}
            >
              Learn
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-md transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.id}
            href={item.href}
            className="relative flex items-center rounded-lg font-medium transition-colors"
            style={{
              gap: "0.675rem",
              padding: "0.5rem 0.675rem",
              fontSize: "0.8rem",
              color: isActive ? "var(--text-primary)" : "var(--text-muted)",
              justifyContent: collapsed ? "center" : "flex-start",
              textDecoration: "none",
            }}
          >
            {isActive && (
              <motion.div
                layoutId="sidebar-highlight"
                className="absolute inset-0 rounded-lg"
                style={{ backgroundColor: "var(--accent-soft)", border: "1px solid var(--border-glow)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            )}
            <Icon size={16} style={{ position: "relative", zIndex: 10, flexShrink: 0 }} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  style={{ position: "relative", zIndex: 10 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        );
      })}
    </motion.nav>
  );
}