import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import ChartCard from "./ChartCard";

function PieChartComponent({ data, onPieClick }) {
  const chartData = [
    {
      name: "Pass",
      value: data.filter((s) => s.status === "Pass").length
    },
    {
      name: "Fail",
      value: data.filter((s) => s.status === "Fail").length
    }
  ].filter((item) => item.value > 0);

  const COLORS = ["#16a34a", "#dc2626"];

  return (
    <ChartCard title="Student Pass/Fail Distribution">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={85}
            label
            onClick={(entry) => onPieClick(entry.name)}
            cursor="pointer"
          >
            {chartData.map((entry) => (
              <Cell
                key={entry.name}
                fill={COLORS[entry.name === "Pass" ? 0 : 1]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default PieChartComponent;