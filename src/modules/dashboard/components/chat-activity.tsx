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
import { useChatActivity } from "../hooks/use-chat-metrics";

const data = [
  {
    name: "Page A",
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: "Page B",
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: "Page C",
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: "Page D",
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: "Page E",
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: "Page F",
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: "Page G",
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];

export const ChatActivity = () => {
  const actiivityChatQuery = useChatActivity();

  if (actiivityChatQuery.isPending) return <div>...</div>;
  if (actiivityChatQuery.isLoading) return <div>Cargando...</div>;
  if (actiivityChatQuery.isError)
    return <div>Error: {actiivityChatQuery.error.message}</div>;
  if (!actiivityChatQuery.data) return <div>No hay datos</div>;

  const data = actiivityChatQuery.data.filter((d) => d.year == "2024");

  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart
        width={500}
        height={300}
        data={data}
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
          dataKey="chatCount"
          className="fill-primary"
          activeDot={{ r: 8 }}
          name="2024"
        />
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
