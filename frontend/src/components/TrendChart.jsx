import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const HealthTrendChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <AreaChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="visit" />
      <YAxis domain={[0, 100]} />
      <Tooltip />
      <Area type="monotone" dataKey="healthScore" stroke="#2563eb" fill="#bfdbfe" />
    </AreaChart>
  </ResponsiveContainer>
);

export const DiseaseFrequencyChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <BarChart data={Object.entries(data || {}).map(([disease, count]) => ({ disease, count }))}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="disease" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Bar dataKey="count" fill="#14b8a6" />
    </BarChart>
  </ResponsiveContainer>
);
