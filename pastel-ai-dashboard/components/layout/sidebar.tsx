"use client";
import { motion } from "framer-motion";
import {
  Home,
  Sparkles,
  BarChart3,
  BookOpen,
  GitBranch,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    icon: Home,
    label: "Dashboard",
  },
  {
    icon: Sparkles,
    label: "AI Insights",
  },
  {
    icon: BarChart3,
    label: "Analytics",
  },
  {
    icon: BookOpen,
    label: "Research",
  },
  {
    icon: GitBranch,
    label: "Projects",
  },
  {
    icon: Settings,
    label: "Settings",
  },
];

export function Sidebar() {
  return (
    <motion.aside
    initial={{ x: -40, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
transition={{ duration: 0.5 }}
      className="
        glass
        h-screen
        w-[280px]
        p-6
        flex
        flex-col
        rounded-r-[32px]
      "
    >
      <div>
        <h1
          className="
            text-3xl
            font-bold
            text-gradient
          "
        >
          Pastel AI
        </h1>

        <p
          className="
            mt-2
            text-sm
            text-[var(--text-secondary)]
          "
        >
          Premium AI Dashboard
        </p>
      </div>

      <nav className="mt-12 flex flex-col gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="
                flex
                items-center
                gap-4
                rounded-2xl
                px-4
                py-4
                transition-all
                duration-300
                hover:bg-pink-100
                hover:scale-[1.02]
              "
            >
              <Icon size={22} />

              <span className="font-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}