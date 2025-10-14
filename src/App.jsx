// App.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const data = [
  { month: 'Jan', sales: 400 },
  { month: 'Feb', sales: 300 },
  { month: 'Mar', sales: 500 },
];

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <h1 className="mb-6 text-3xl font-bold text-white">Monthly Sales</h1>
      <div className="rounded-lg bg-gray-800 p-4 shadow-lg">
        <LineChart width={500} height={300} data={data}>
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#4ade80"
            strokeWidth={2}
          />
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
        </LineChart>
      </div>
    </div>
  );
}

export default App;
