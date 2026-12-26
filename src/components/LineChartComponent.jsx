import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import ChartCard from "./ChartCard";

function LineChartComponent({ data, onPointClick }) {
  const chartData = [1, 2, 3].map((semester) => {
    const records = data.filter(
      (student) => student.semester === semester
    );

    const average = records.length
      ? records.reduce((sum, student) => sum + student.marks, 0) /
        records.length
      : 0;

    return {
      semester: `Semester ${semester}`,
      semesterNumber: semester,
      average: Number(average.toFixed(2))
    };
  }).filter((item) => item.average > 0);

  return (
    <ChartCard title="Semester-wise Performance Trends">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="semester" />
          <YAxis domain={[0, 100]} />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="average"
            stroke="#9333ea"
            strokeWidth={3}
            activeDot={{
              r: 7,
              onClick: (_, payload) =>
                onPointClick(payload.payload.semesterNumber)
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default LineChartComponent;