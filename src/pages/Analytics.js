import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", subs: 30 },
  { name: "Feb", subs: 45 },
  { name: "Mar", subs: 60 },
  { name: "Apr", subs: 50 },
  { name: "May", subs: 80 },
  { name: "Jun", subs: 90 }
];

export default function Analytics() {
  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '1.5rem', fontWeight: '600' }}>
        Subscription Analytics
      </h2>
      <div style={{
        background: "var(--card-gradient)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0px 4px 20px rgba(0,0,0,0.3)"
      }}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="name" stroke="#A0A0A0" />
            <YAxis stroke="#A0A0A0" />
            <Tooltip />
            <Line type="monotone" dataKey="subs" stroke="#E4002B" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
