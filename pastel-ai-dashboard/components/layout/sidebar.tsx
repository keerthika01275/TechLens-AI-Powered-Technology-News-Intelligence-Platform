"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Sparkles,
  BarChart3,
  BookOpen,
  GitBranch,
  Bookmark,
  Settings,
  Network,
  GraduationCap,
  Building2,
} from "lucide-react";

const menuItems = [
  {
    icon: Home,
    label: "Dashboard",
    href: "/",
  },
  {
    icon: Sparkles,
    label: "AI Insights",
    href: "/ai-insights",
  },
  {
    icon: Network,
    label: "Knowledge Graph",
    href: "/graph",
  },
  {
    icon: GraduationCap,
    label: "Skill Roadmaps",
    href: "/learning",
  },
  {
    icon: Building2,
    label: "Companies",
    href: "/companies",
  },
  {
    icon: BarChart3,
    label: "Analytics",
    href: "/analytics",
  },
  {
    icon: BookOpen,
    label: "Research",
    href: "/research",
  },
  {
    icon: GitBranch,
    label: "Projects",
    href: "/projects",
  },
  {
    icon: Bookmark,
    label: "Bookmarks",
    href: "/bookmarks",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="
        glass
        min-h-screen
        w-[280px]
        p-6
        flex
        flex-col
        sticky
        top-0
        rounded-r-[32px]
        z-20
        shrink-0
      "
    >
      <div>
        <Link href="/">
          <h1 className="text-3xl font-bold text-gradient">
            TechLens AI
          </h1>
        </Link>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Technology Intelligence
        </p>
      </div>

      <nav className="mt-8 flex flex-col gap-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`
                flex
                items-center
                gap-4
                rounded-2xl
                px-4
                py-3
                transition-all
                duration-300
                text-sm
                ${
                  isActive
                    ? "bg-pink-500 text-white shadow-lg shadow-pink-200"
                    : "hover:bg-pink-100 dark:hover:bg-pink-900/30 text-gray-700 dark:text-gray-200 hover:scale-[1.02]"
                }
              `}
            >
              <Icon size={18} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
}