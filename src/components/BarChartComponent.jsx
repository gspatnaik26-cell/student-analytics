import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import ChartCard from "./ChartCard";

function BarChartComponent({ data, onBarClick }) {
  const departments = ["CSE", "ECE", "IT"];

  const chartData = departments
    .map((department) => {
      const records = data.filter(
        (student) => student.department === department
      );

      const average = records.length
        ? records.reduce((sum, student) => sum + student.marks, 0) /
          records.length
        : 0;

      return {
        department,
        average: Number(average.toFixed(2))
      };
    })
    .filter((item) => item.average > 0);

  return (
    <ChartCard title="Department-wise Average Marks">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="department" />
          <YAxis domain={[0, 100]} />
          <Tooltip />

          <Bar
            dataKey="average"
            fill="#2563eb"
            onClick={(entry) => onBarClick(entry.department)}
            cursor="pointer"
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default BarChartComponent;