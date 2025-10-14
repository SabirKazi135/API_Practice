import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

function App() {
  const [data, setData] = useState([
    { month: 'Jan', sales: 400, revenue: 240 },
    { month: 'Feb', sales: 300, revenue: 139 },
    { month: 'Mar', sales: 500, revenue: 300 },
  ]);

  function addData() {
    setData([
      ...data,
      {
        month: 'Apr',
        sales: Math.floor(Math.random() * 500),
        revenue: Math.floor(Math.random() * 400),
      },
    ]);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-6">
      <h1 className="mb-6 text-3xl font-bold text-white">
        Monthly Sales & Revenue
      </h1>
      <div className="rounded-lg bg-gray-800 p-4 shadow-lg">
        <LineChart width={600} height={350} data={data}>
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
      </div>
      <button
        onClick={addData}
        className="mt-6 rounded-lg bg-green-600 px-6 py-2 font-semibold text-white shadow-md transition hover:bg-green-500"
      >
        Add Random Data
      </button>
    </div>
  );
}

export default App;
