import React, { useState, useEffect } from "react";
import ResourceCard from "../components/A_ResourceCard";
import ThresholdUpdater from "../components/A_ThresholdUpdater";
import { Activity, AlertTriangle, CheckCircle2 } from "lucide-react";

const A_Resource = () => {
  const [threshold, setThreshold] = useState(70);
  const [cpuUsage, setCpuUsage] = useState(null);
  const [memoryUsage, setMemoryUsage] = useState(null);
  const [latestAlert, setLatestAlert] = useState("Loading...");

  // Simulate fetching resource data
  useEffect(() => {
    const interval = setInterval(() => {
      const simulatedCpu = Math.floor(Math.random() * 100);
      const simulatedMemory = Math.floor(Math.random() * 100);
      setCpuUsage(simulatedCpu);
      setMemoryUsage(simulatedMemory);

      // Set alert message
      if (simulatedCpu > threshold || simulatedMemory > threshold) {
        setLatestAlert(
          `High usage detected! CPU: ${simulatedCpu}%, Memory: ${simulatedMemory}%`
        );
      } else {
        setLatestAlert("No alerts");
      }
    }, 3000);

    return () => clearInterval(interval); // Cleanup
  }, [threshold]);

  const handleThresholdUpdate = () => {
    alert(`Threshold updated to ${threshold}%`);
  };

  const isAlertActive = latestAlert !== "No alerts" && latestAlert !== "Loading...";

  return (
    <div className="space-y-6 max-h-[75vh] overflow-y-auto custom-scroll pr-1">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Activity className="w-5 h-5 text-amber-400" />
          System Telemetry
        </h2>
        <p className="text-xs text-slate-400">Real-time compiler infrastructure monitoring</p>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ResourceCard
          title="CPU Usage"
          current={cpuUsage}
          alert={cpuUsage > threshold}
          threshold={threshold}
        />
        <ResourceCard
          title="Memory Usage"
          current={memoryUsage}
          alert={memoryUsage > threshold}
          threshold={threshold}
        />
      </div>

      {/* Alert Banner */}
      <div
        className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
          isAlertActive
            ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
            : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
        }`}
      >
        {isAlertActive ? (
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
        )}
        <div>
          <div className="text-xs font-bold">
            {isAlertActive ? "⚠ Active Alert" : "✓ System Normal"}
          </div>
          <p className="text-[11px] mt-0.5 opacity-80">{latestAlert}</p>
        </div>
      </div>

      {/* Threshold Updater */}
      <ThresholdUpdater
        threshold={threshold}
        setThreshold={setThreshold}
        onUpdate={handleThresholdUpdate}
      />
    </div>
  );
};

export default A_Resource;
