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
import React from "react";

//const colorLines = ["#337eff", "#8884d8", "#82ca9d", "#FF5733", "#223B82"];

type Props = {
  date: Date;
};

export const ChatActivityChart: React.FC<Props> = ({ date }) => {
  const actiivityChatQuery = useChatActivity(date);

  if (actiivityChatQuery.isError)
    return <div>Error: {actiivityChatQuery.error.message}</div>;

  const data = actiivityChatQuery.data?.map((item) => ({
    ...item,
    month: item.month[0].toUpperCase() + item.month.slice(1),
  }));

  const sortedData = data?.toSorted((a, b) => {
    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];
    return months.indexOf(a.month) - months.indexOf(b.month);
  });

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
        data={sortedData ?? []}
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

        <Tooltip />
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
