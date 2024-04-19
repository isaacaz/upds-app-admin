import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useChatActivity } from "../../hooks/use-chat-metrics";
import React, { useMemo } from "react";
import { months } from "@/data/months";

//const colorLines = ["#337eff", "#8884d8", "#82ca9d", "#FF5733", "#223B82"];

type Props = {
  date: Date;
};

export const ChatActivityChart: React.FC<Props> = ({ date }) => {
  const actiivityChatQuery = useChatActivity(date);

  const filterData = useMemo(() => {
    if (!actiivityChatQuery.data?.length) return [];

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    return actiivityChatQuery.data.filter((item) => {
      const itemMonth = months.indexOf(item.month);
      const itemYear = date.getFullYear();

      // Si el año del item es mayor que el año actual, lo ignoramos
      if (itemYear > currentYear) return false;
      // Si el año del item es igual al año actual y el mes es mayor que el mes actual, lo ignoramos
      if (itemYear === currentYear && itemMonth > currentMonth) return false;

      return true; // Mantenemos el item si no cumple ninguna de las condiciones anteriores
    });
  }, [actiivityChatQuery.data]);

  if (actiivityChatQuery.isError)
    return <div>Error: {actiivityChatQuery.error.message}</div>;

  const data = actiivityChatQuery.data ?? [];

  /*   const allYears = data.reduce((acc, item) => {
    Object.keys(item).forEach((key) => {
      if (key !== "month") {
        acc.add(key);s
      }
    });
    return acc;
  }, new Set()); */

  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart
        width={500}
        height={300}
        data={filterData}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />

        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
          }}
        />
        <Legend />

        <Line
          type="monotone"
          dataKey={"chatCount"}
          /* stroke={""} */
          className="fill-primary"
          activeDot={{ r: 8 }}
          name={date.getFullYear() + ""}
        />

        {/*  {Array.from(allYears).map((year, index) => (
          <Line
            key={year as string}
            type="monotone"
            dataKey={year as string}
            stroke={colorLines[index]}
            className="fill-primary"
            activeDot={{ r: 8 }}
          />
        ))} */}

        {/*   <Line
          type="monotone"
          data={data.filter((d) => d.year == "2024")}
          dataKey="chatCount"
          className="fill-primary"
          activeDot={{ r: 8 }}
          name="2024"
        /> */}
        {/* 
        <Line
          type="monotone"
          dataKey={getXValueData1}
          stroke="#8884d8"
          dot={false}
        />
        <Line
          type="monotone"
          dataKey={getXValueData2}
          stroke="red"
          dot={false}
        /> */}

        {/*  <Line type="monotone" data={data} dataKey="uv" stroke="#82ca9d" /> */}

        {/*   <Line
          type="monotone"
          dataKey="chatCount"
          stroke="#8884d8"
          activeDot={{ r: 8 }}
          name="adw"
        /> */}
        {/* <Line type="monotone" dataKey="uv" stroke="#82ca9d" /> */}
      </LineChart>
    </ResponsiveContainer>
  );
};
