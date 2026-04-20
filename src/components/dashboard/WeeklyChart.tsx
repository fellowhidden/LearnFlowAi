"use client";

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

interface WeeklyChartProps {
  data: { day: string; modules: number }[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const chartData = data.length > 0 ? data : [
    { day: "Mon", modules: 0 },
    { day: "Tue", modules: 0 },
    { day: "Wed", modules: 0 },
    { day: "Thu", modules: 0 },
    { day: "Fri", modules: 0 },
    { day: "Sat", modules: 0 },
    { day: "Sun", modules: 0 },
  ];

  return (
    <div className="glass-card p-5">
      <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
        Weekly Activity
      </h3>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94A3B8" }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: "hsl(217.2, 32.6%, 11%)",
                border: "1px solid hsl(217.2, 32.6%, 17.5%)",
                borderRadius: "8px",
                color: "#F1F5F9",
                fontSize: 12,
              }}
              cursor={{ fill: "rgba(79, 70, 229, 0.1)" }}
            />
            <Bar
              dataKey="modules"
              fill="url(#barGradient)"
              radius={[4, 4, 0, 0]}
              maxBarSize={32}
            />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
