import {
  XAxis,
  YAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  Tooltip,
  CartesianGrid,
} from "recharts";
import React from "react";
import { useCalendarAnalytics } from "../../hooks/use-calendar-metrics";

type Props = {
  date: Date;
};

const colorLines = ["#337eff", "#8884d8", "#82ca9d"];

export const CalendarAnalyticsChart: React.FC<Props> = ({ date }) => {
  const calendarAnalyticsQuery = useCalendarAnalytics(date);

  const data = calendarAnalyticsQuery.data;
  console.log("🚀 ~ data:", data);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />

        <Legend />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
          }}
        />
        <Bar
          dataKey="presencial"
          fill={colorLines[0]}
          radius={[4, 4, 0, 0]}
          stackId={"a"}
          name="Presencial"
        />
        <Bar
          dataKey="semipresencial"
          fill={colorLines[1]}
          radius={[4, 4, 0, 0]}
          stackId={"a"}
          name="Semipresencial"
        />
        <Bar
          dataKey="eventos"
          fill={colorLines[2]}
          radius={[4, 4, 0, 0]}
          stackId={"a"}
          name="Eventos"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
