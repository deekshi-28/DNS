import React, { useState } from "react";
import { fetchUserDNA, fetchUserDNACode } from "../services/api";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

const UserDNAPage = () => {
  const [userId, setUserId] = useState("");
  const [userData, setUserData] = useState(null);
  const [dnaCode, setDnaCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = async () => {
    if (!userId.trim()) {
      setError("Please enter a user ID");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const dnaResponse = await fetchUserDNA(userId);
      const codeResponse = await fetchUserDNACode(userId);

      setUserData(dnaResponse.data);
      setDnaCode(codeResponse.data.dna_code);

    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  const prepareRadarData = () => {
    if (!userData) return [];

    return [
      {
        subject: "Send Amount",
        A: userData?.send_DNA?.avg_send_amount / 10000,
        fullMark: 100,
      },
      {
        subject: "Receive Amount",
        A: userData?.receive_DNA?.avg_receive_amount / 10000,
        fullMark: 100,
      },
      {
        subject: "Frequency",
        A: userData?.send_DNA?.frequency_score ?? 0,
        fullMark: 100,
      },
      {
        subject: "Time Pattern",
        A: userData?.send_DNA?.time_pattern_score ?? 0,
        fullMark: 100,
      },
      {
        subject: "Trust Score",
        A: userData?.trust_graph?.trust_score ?? 0,
        fullMark: 100,
      },
    ];
  };

  const prepareBarData = () => {
    if (!userData) return [];

    return [
      { name: "Send", amount: userData?.send_DNA?.avg_send_amount ?? 0 },
      { name: "Receive", amount: userData?.receive_DNA?.avg_receive_amount ?? 0 },
    ];
  };

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* INPUT CARD */}
      <div className="p-6 bg-matrix-surface/80 rounded-2xl shadow-glow-jade border border-jade-500/10">
        <h2 className="text-3xl text-jade-400 font-bold mb-4">User DNA Analysis</h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter user ID"
            className="px-4 py-3 bg-matrix-bg border border-jade-500/20 rounded-xl w-64"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />

          <button
            onClick={handleFetch}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-jade-500 to-emerald-500 rounded-xl text-black font-bold"
          >
            {loading ? "Loading..." : "Fetch DNA"}
          </button>
        </div>

        {error && <p className="text-red-400 mt-2">{error}</p>}
      </div>

      {userData && (
        <>
          {/* DNA CODE */}
          <div className="p-5 bg-matrix-surface/70 rounded-xl border border-jade-500/20 shadow-glow-jade">
            <h3 className="text-lg font-bold text-jade-400">MoneyDNA Code</h3>
            <p className="text-2xl text-matrix-text mt-2 font-mono">{dnaCode}</p>
          </div>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card title="Avg Send Amount" value={`₹${userData.send_DNA.avg_send_amount}`} />
            <Card title="Avg Receive Amount" value={`₹${userData.receive_DNA.avg_receive_amount}`} />
            <Card title="Time Pattern" value={userData.send_DNA.time_of_day_pattern} />
            <Card title="Trust Score" value={userData.trust_graph.trust_score} />
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Radar */}
            <ChartCard title="Behavior Radar">
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={prepareRadarData()}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <Radar dataKey="A" stroke="#00C896" fill="#00C896" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Bar */}
            <ChartCard title="Send vs Receive">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={prepareBarData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#00C896" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

          </div>

        </>
      )}
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-matrix-bg border border-jade-500/20 rounded-2xl p-6 shadow-glow-jade">
    <h3 className="text-sm text-jade-400">{title}</h3>
    <p className="text-3xl font-black text-matrix-text mt-2">{value}</p>
  </div>
);

const ChartCard = ({ title, children }) => (
  <div className="bg-matrix-bg border border-jade-500/20 rounded-2xl p-6 shadow-glow-jade">
    <h3 className="text-lg text-jade-400 font-bold mb-4">{title}</h3>
    {children}
  </div>
);

export default UserDNAPage;
