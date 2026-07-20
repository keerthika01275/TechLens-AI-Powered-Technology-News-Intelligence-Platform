"use client";

import { motion } from "framer-motion";

import {
  TrendingUp,
  Brain,
  BookOpen,
  Activity,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export function StatsCard({
  title,
  value,
  change,
  icon,
}: StatsCardProps) {
  const icons = {
    trending: TrendingUp,
    brain: Brain,
    book: BookOpen,
    activity: Activity,
  };

  const Icon =
    icons[icon as keyof typeof icons];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}

      className="
        glass
        group
        rounded-[28px]
        p-6
        transition-all
        duration-300
        hover:shadow-2xl
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <p
            className="
              text-sm
              text-[var(--text-secondary)]
            "
          >
            {title}
          </p>

          <h3
            className="
              mt-3
              text-4xl
              font-bold
            "
          >
            {value}
          </h3>

          <p
            className="
              mt-3
              text-sm
              font-medium
              text-green-500
            "
          >
            {change}
          </p>
        </div>

        <div
          className="
            pink-gradient
            rounded-2xl
            p-4
            text-white
            transition-transform
            duration-300
            group-hover:rotate-6
          "
        >
          <Icon size={26} />
        </div>
      </div>
    </motion.div>
  );
}