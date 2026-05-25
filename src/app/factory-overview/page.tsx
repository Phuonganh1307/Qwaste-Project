"use client";

import React, { useState } from "react";
import { Zap, Clock, PauseCircle, XCircle, ChevronUp, ChevronDown, User, Monitor } from "lucide-react";

import { getFactoryKPIs, getMachines, Machine, FactoryKPIs } from "@/lib/api/factory";

export default function FactoryOverviewPage() {
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({
    "thuan-hung-1": true,
    "noi-that": true,
  });

  const [kpis, setKpis] = React.useState<FactoryKPIs | null>(null);
  const [machines, setMachines] = React.useState<Machine[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [kpiData, machinesData] = await Promise.all([
          getFactoryKPIs(),
          getMachines()
        ]);
        setKpis(kpiData);
        setMachines(machinesData);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500 animate-pulse">Loading Factory Data...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Top KPI Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Energy Consumption */}
        <div className="flex items-center bg-[#e8f5fb] border border-[#bce0f0] rounded-xl shadow-sm p-5 gap-5 h-32">
          <div className="flex items-center justify-center flex-shrink-0">
            <Zap className="h-12 w-12 text-[#60a5fa] stroke-[1.5]" />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <p className="text-xs font-semibold text-gray-500 mb-1 truncate">Energy Consumption</p>
            <div className="flex flex-col leading-tight">
              <span className="text-xl xl:text-2xl font-bold text-[#1e3a8a] truncate">{kpis?.energyConsumption || '0'}</span>
              <span className="text-sm font-bold text-[#1e3a8a] mt-1">kWh</span>
            </div>
          </div>
        </div>
        
        {/* Total Run Time */}
        <div className="flex items-center bg-[#f1fcf5] border border-[#bbf0ce] rounded-xl shadow-sm p-5 gap-5 h-32">
          <div className="flex items-center justify-center flex-shrink-0">
             <Clock className="h-12 w-12 text-[#4ade80] stroke-[1.5]" />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <p className="text-xs font-semibold text-gray-500 mb-1 truncate">Total Run Time</p>
            <span className="text-3xl font-bold text-[#1e3a8a] truncate">{kpis?.totalRunTime || '0h0m'}</span>
          </div>
        </div>
        
        {/* Total Stop Time */}
        <div className="flex items-center bg-[#fefbe8] border border-[#fde047] rounded-xl shadow-sm p-5 gap-5 h-32">
          <div className="flex items-center justify-center flex-shrink-0">
             <PauseCircle className="h-12 w-12 text-[#fbbf24] stroke-[1.5]" />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <p className="text-xs font-semibold text-gray-500 mb-1 truncate">Total Stop Time</p>
            <span className="text-3xl font-bold text-[#1e3a8a] truncate">{kpis?.totalStopTime || '0h0m'}</span>
          </div>
        </div>
        
        {/* Total Error Time */}
        <div className="flex items-center bg-[#fef2f2] border border-[#fecaca] rounded-xl shadow-sm p-5 gap-5 h-32">
          <div className="flex items-center justify-center flex-shrink-0">
             <XCircle className="h-12 w-12 text-[#f87171] stroke-[1.5]" />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <p className="text-xs font-semibold text-gray-500 mb-1 truncate">Total Error Time</p>
            <span className="text-3xl font-bold text-[#1e3a8a] truncate">{kpis?.totalErrorTime || '0h0m'}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col gap-4">
        {/* Factory Header (Dark Blue) */}
        <div className="rounded-xl overflow-hidden bg-[#1e3a8a] text-white shadow-md">
          <div className="flex items-center justify-between p-4 px-6">
            <div className="flex items-center gap-4">
              <ChevronUp className="h-5 w-5 text-gray-300" />
              <div className="flex flex-col">
                <h2 className="text-xl font-bold">Thuận Hưng Xưởng 1</h2>
                <span className="text-[10px] text-gray-300">X1TH • 3 lines • 11 machines</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <div className="flex flex-col items-center border-l border-white/20 pl-6">
                <div className="flex items-center gap-1 text-[10px] text-gray-300">
                  <Zap className="h-3 w-3" /> Energy
                </div>
                <span className="font-bold text-sm">855.7 kWh</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-gray-300">
                  <Clock className="h-3 w-3" /> Run
                </div>
                <span className="font-bold text-sm">66h1m</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-gray-300">
                  <PauseCircle className="h-3 w-3" /> Stop
                </div>
                <span className="font-bold text-sm">19h59m</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-gray-300">
                  <XCircle className="h-3 w-3 text-red-400" /> Error
                </div>
                <span className="font-bold text-sm">1h33m</span>
              </div>
              <div className="flex flex-col items-center border-l border-white/20 pl-6">
                <div className="flex items-center gap-1 text-[10px] text-gray-300">
                  <User className="h-3 w-3" /> Operator Count
                </div>
                <span className="font-bold text-sm">28</span>
              </div>
            </div>
          </div>
        </div>

        {/* NỘI THẤT Section */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm relative overflow-hidden">
          {/* Thick Left Border */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#1e3a8a]"></div>
          
          <div className="flex flex-col">
            {/* Section Header Row */}
            <div 
              className="flex items-center gap-4 p-4 pl-6 border-b border-gray-100 cursor-pointer"
              onClick={() => toggleSection("noi-that")}
            >
              <ChevronUp className="h-5 w-5 text-gray-500" />
              <div className="px-2 py-0.5 bg-gray-200 text-gray-700 text-sm font-semibold rounded">
                LN-1
              </div>
              <h3 className="text-base font-bold text-gray-800 tracking-wide">NỘI THẤT</h3>
              
              <div className="flex items-center gap-2 ml-4">
                <div className="px-3 py-1 bg-[#eafff0] border border-green-200 text-green-700 text-xs font-semibold rounded-md">
                  Run: <span className="font-bold">49h37m</span>
                </div>
                <div className="px-3 py-1 bg-[#fff8e6] border border-orange-200 text-orange-700 text-xs font-semibold rounded-md">
                  Stop: <span className="font-bold">13h18m</span>
                </div>
                <div className="px-3 py-1 bg-[#fff0f0] border border-red-200 text-red-700 text-xs font-semibold rounded-md">
                  Error: <span className="font-bold">0h38m</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <div className="flex items-center gap-1 px-2 py-1 border border-gray-200 rounded-md text-xs font-medium">
                  <Monitor className="h-3 w-3" /> 8
                </div>
                <div className="flex items-center gap-1 px-2 py-1 border border-gray-200 rounded-md text-xs font-medium">
                  <User className="h-3 w-3" /> 23
                </div>
              </div>
            </div>

            {/* Section Content (Machines Grid) */}
            {expandedSections["noi-that"] && (
              <div className="p-6 pl-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
                  {machines.map((machine) => (
                    <div key={machine.id} className="bg-gray-100 border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col text-gray-800">
                      <div className="p-3 text-center border-b border-gray-200 bg-gray-200/50">
                        <div className="font-bold text-sm mb-1 text-gray-900">{machine.code}</div>
                        <div className="text-xs font-medium line-clamp-1 text-gray-700">{machine.name}</div>
                        <div className="text-[10px] text-gray-500 mt-1">{machine.subCode}</div>
                      </div>
                      <div className="p-3 text-xs space-y-2 font-medium">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Online</span>
                          <span className="font-semibold text-gray-700">{machine.onlineDuration}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Offline</span>
                          <span className="font-semibold text-gray-700">{machine.offlineDuration}</span>
                        </div>
                        <div className="border-t border-gray-200 my-2 pt-2"></div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Operators</span>
                          <span className="font-bold text-gray-900">{machine.operatorCount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Production count</span>
                          <span className="font-bold text-gray-900">{machine.productionCount}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tan-Test Space Level Rows */}
        <div className="flex flex-col gap-3">
          {["Tan-Test Space Level 4", "Tan-Test Space Level 41", "Tan-Test Space Level 41111", "Tan-Test Space Level 43"].map((level, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-100 shadow-sm relative overflow-hidden flex items-center p-3 pl-6 gap-4">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#4ade80]"></div>
              <ChevronDown className="h-5 w-5 text-[#4ade80]" />
              <div className="px-3 py-1 bg-[#f0fdf4] border border-[#bbf0ce] text-[#22c55e] text-xs font-semibold rounded-md">
                {level === "Tan-Test Space Level 4" ? "TANTESTSL4" : 
                 level === "Tan-Test Space Level 41" ? "TESTSL41" : 
                 level === "Tan-Test Space Level 41111" ? "TESTSL42" : "TESTSL43"}
              </div>
              <span className="font-semibold text-gray-800 text-sm">{level}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
