import "./MandiPrices.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MandiChart = ({ data, lang }) => {
  return (
    <div className="chart-box">
      <h3>{lang === "en" ? "📈 Price Trend" : "📈 मूल्य रुझान"}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="commodity" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="modal_price" stroke="#2e7d32" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MandiChart;
