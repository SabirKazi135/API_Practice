import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

function Text() {
  const data = [
    { day: 'Mon', temp: 20 },
    { day: 'Tue', temp: 22 },
    { day: 'Wed', temp: 19 },
    { day: 'Thu', temp: 24 },
    { day: 'Fri', temp: 21 },
    { day: 'Sat', temp: 23 },
    { day: 'Sun', temp: 20 },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <h1 className="mb-6 text-3xl font-bold text-white">Monthly Sales</h1>
      <div className="rounded-lg bg-gray-800 p-4 shadow-lg">
        <LineChart width={500} height={300} data={data}>
          <Line type="monotone" dataKey="temp" stroke="green" strokeWidth={3} />
          <CartesianGrid stroke="#555" strokeDasharray="10 5" />
          <XAxis dataKey="day" stroke="#ccc" />
          <YAxis domain={[16, 26]} stroke="#ccc" />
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

export default Text;
