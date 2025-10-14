import React, { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const initialData = [
  { month: 'Jan', sales: 400, revenue: 240, customers: 120 },
  { month: 'Feb', sales: 300, revenue: 139, customers: 98 },
  { month: 'Mar', sales: 500, revenue: 300, customers: 150 },
  { month: 'Apr', sales: 450, revenue: 280, customers: 130 },
  { month: 'May', sales: 600, revenue: 400, customers: 200 },
  { month: 'Jun', sales: 700, revenue: 500, customers: 250 },
  { month: 'Jul', sales: 650, revenue: 450, customers: 220 },
  { month: 'Aug', sales: 800, revenue: 600, customers: 300 },
  { month: 'Sep', sales: 750, revenue: 550, customers: 280 },
  { month: 'Oct', sales: 900, revenue: 700, customers: 350 },
  { month: 'Nov', sales: 950, revenue: 720, customers: 360 },
  { month: 'Dec', sales: 1000, revenue: 800, customers: 400 },
];

const initialPieData = [
  { name: 'Electronics', value: 400 },
  { name: 'Clothing', value: 300 },
  { name: 'Books', value: 300 },
  { name: 'Toys', value: 200 },
];

const initialScatterData = [
  { x: 100, y: 200 },
  { x: 120, y: 100 },
  { x: 170, y: 300 },
  { x: 140, y: 250 },
  { x: 150, y: 400 },
  { x: 110, y: 280 },
];

const initialRadarData = [
  { subject: 'Math', A: 120, B: 110, fullMark: 150 },
  { subject: 'Physics', A: 98, B: 130, fullMark: 150 },
  { subject: 'Chemistry', A: 86, B: 130, fullMark: 150 },
  { subject: 'Biology', A: 99, B: 100, fullMark: 150 },
  { subject: 'English', A: 85, B: 90, fullMark: 150 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

function App() {
  const [data, setData] = useState(initialData);
  const [pieData, setPieData] = useState(initialPieData);
  const [scatterData, setScatterData] = useState(initialScatterData);
  const [radarData, setRadarData] = useState(initialRadarData);

  const randomizeAllData = () => {
    // Line / Bar / Area / Composed
    setData(
      data.map((item) => ({
        ...item,
        sales: Math.floor(Math.random() * 1000),
        revenue: Math.floor(Math.random() * 800),
        customers: Math.floor(Math.random() * 400),
      })),
    );

    // Pie
    setPieData(
      pieData.map((item) => ({
        ...item,
        value: Math.floor(Math.random() * 500),
      })),
    );

    // Scatter
    setScatterData(
      scatterData.map((item) => ({
        x: Math.floor(Math.random() * 500),
        y: Math.floor(Math.random() * 500),
      })),
    );

    // Radar
    setRadarData(
      radarData.map((item) => ({
        ...item,
        A: Math.floor(Math.random() * 150),
        B: Math.floor(Math.random() * 150),
      })),
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h1 className="mb-6 text-center text-4xl font-bold">
        Recharts Dashboard
      </h1>

      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transform">
        <button
          onClick={randomizeAllData}
          className="rounded-lg bg-green-600 px-6 py-3 font-semibold shadow-lg transition hover:bg-green-500"
        >
          Randomize All Data
        </button>
      </div>

      {/* Line Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">Line Chart - Sales & Revenue</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid stroke="#555" strokeDasharray="5 5" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#22c55e"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">
          Bar Chart - Customers per Month
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid stroke="#555" strokeDasharray="5 5" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Bar dataKey="customers" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">Pie Chart - Product Category</h2>
        <ResponsiveContainer width="50%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Area Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">
          Area Chart - Cumulative Sales
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid stroke="#555" strokeDasharray="5 5" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#22c55e"
              fill="#22c55e"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Scatter Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">Scatter Chart - X vs Y</h2>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid stroke="#555" strokeDasharray="5 5" />
            <XAxis type="number" dataKey="x" name="X Value" stroke="#ccc" />
            <YAxis type="number" dataKey="y" name="Y Value" stroke="#ccc" />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Scatter name="Points" data={scatterData} fill="#facc15" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">Radar Chart - Student Scores</h2>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" stroke="#ccc" />
            <PolarRadiusAxis stroke="#ccc" />
            <Radar
              name="Student A"
              dataKey="A"
              stroke="#22c55e"
              fill="#22c55e"
              fillOpacity={0.6}
            />
            <Radar
              name="Student B"
              dataKey="B"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.6}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Composed Chart */}
      <div className="mb-12 rounded-lg bg-gray-800 p-4 shadow-lg">
        <h2 className="mb-2 text-xl font-bold">
          Composed Chart - Sales, Revenue & Customers
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={data}>
            <CartesianGrid stroke="#555" strokeDasharray="5 5" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Bar dataKey="sales" barSize={20} fill="#f97316" />
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" />
            <Area
              type="monotone"
              dataKey="customers"
              fill="#22c55e"
              stroke="#22c55e"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
