import React from "react";

const dummyMetrics = {
  FundA: { CAGR: "12.5%", Alpha: "1.2", Beta: "0.9", SD: "10.3%" },
  FundB: { CAGR: "11.0%", Alpha: "0.8", Beta: "1.1", SD: "11.2%" },
};

const PerformanceMetrics = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {Object.entries(dummyMetrics).map(([fund, metrics]) => (
        <div
          key={fund}
          className="bg-white p-4 rounded shadow flex flex-col items-start"
        >
          <h3 className="text-lg font-semibold mb-2">{fund}</h3>
          <p>CAGR: {metrics.CAGR}</p>
          <p>Alpha: {metrics.Alpha}</p>
          <p>Beta: {metrics.Beta}</p>
          <p>Std Dev: {metrics.SD}</p>
        </div>
      ))}
    </div>
  );
};

export default PerformanceMetrics;
