"use client";
import { motion } from "framer-motion";
import {
  Bell,
  Search,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
export function Topbar() {
  const { theme, setTheme } = useTheme();

const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return null;
  return (
    <motion.header
    initial={{ y: -20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.5 }}
      className="
        glass
        flex
        items-center
        justify-between
        rounded-[28px]
        px-6
        py-4
      "
    >
      {/* Search */}

      <div
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-pink-200
          bg-white/70
          px-4
          py-3
          w-[360px]
        "
      >
        <Search
          size={18}
          className="text-pink-500"
        />

        <input
          type="text"
          placeholder="Search technologies, papers, news..."
          className="
            w-full
            bg-transparent
            outline-none
            text-sm
          "
        />
      </div>

      {/* Actions */}

      <div className="flex items-center gap-4">
        <button
          className="
            glass
            rounded-2xl
            p-3
            hover:scale-105
            transition-all
          "
        >
          <Bell size={20} />
        </button>

      <button
  onClick={() =>
    setTheme(
      theme === "dark"
        ? "light"
        : "dark"
    )
  }

  className="
    glass
    rounded-2xl
    p-3
    hover:scale-105
    transition-all
  "
>
  {theme === "dark" ? (
    <Sun size={20} />
  ) : (
    <Moon size={20} />
  )}
</button>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-white/70
            px-4
            py-2
          "
        >
          <div
            className="
              h-10
              w-10
              rounded-full
              pink-gradient
            "
          />

          <div>
            <p className="text-sm font-semibold">
              Keerthika
            </p>

            <p
              className="
                text-xs
                text-[var(--text-secondary)]
              "
            >
              Premium User
            </p>
          </div>
        </div>
      </div>
    </motion.header>
  );
}