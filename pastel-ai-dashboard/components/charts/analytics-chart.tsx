"use client";
import { motion } from "framer-motion";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 210 },
  { month: "Mar", users: 180 },
  { month: "Apr", users: 320 },
  { month: "May", users: 280 },
  { month: "Jun", users: 420 },
  { month: "Jul", users: 510 },
];

export function AnalyticsChart() {
  return (
    <motion.div
    initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
      className="
        glass
        rounded-[32px]
        p-6
      "
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Technology Growth
        </h2>

        <p
          className="
            mt-2
            text-sm
            text-[var(--text-secondary)]
          "
        >
          Monthly AI & technology engagement analytics
        </p>
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="pinkGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#F472B6"
                  stopOpacity={0.8}
                />

                <stop
                  offset="100%"
                  stopColor="#F472B6"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="users"
              stroke="#EC4899"
              strokeWidth={4}
              fill="url(#pinkGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
   </motion.div>
  );
}