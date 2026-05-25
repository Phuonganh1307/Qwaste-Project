"use client";

import React, { useState, useEffect } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, CheckCircle2, CircleDashed, ArrowRight, Filter } from "lucide-react";

export default function OperatorKanbanPage() {
  const { schedules, setSchedules, departments, operations, opContents } = useMasterData();
  
  // Mock login: Default to the first department if available, or "all"
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>("all");

  // Automatically select the first department if not set and departments exist
  useEffect(() => {
    if (departments.length > 0 && selectedDepartmentId === "all") {
      setSelectedDepartmentId(departments[0].id);
    }
  }, [departments]);

  const moveTask = (taskId: string, newStatus: string) => {
    setSchedules((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task))
    );
  };

  const getName = (list: any[], id: string) => list.find(item => item.id === id)?.name || id;

  // Filter schedules based on the selected department
  const filteredTasks = selectedDepartmentId === "all" 
    ? schedules 
    : schedules.filter(s => s.departmentId === selectedDepartmentId);

  // Note: The Production Scheduling page uses "To-Do" with a capital D and hyphen,
  // matching it exactly here.
  const todoTasks = filteredTasks.filter((t) => t.status === "To-Do");
  const inProgressTasks = filteredTasks.filter((t) => t.status === "In Progress");
  const doneTasks = filteredTasks.filter((t) => t.status === "Done");

  const renderTaskCard = (task: any) => (
    <Card key={task.id} className="mb-4 hover:shadow-md transition-shadow border-l-4 border-l-[#1e3a8a]">
      <CardHeader className="p-3 pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-bold text-gray-800">{getName(operations, task.operationId)}</CardTitle>
        <Badge variant={task.status === "Done" ? "default" : "secondary"} className={
          task.status === "Done" ? "bg-green-100 text-green-800 hover:bg-green-200" :
            task.status === "In Progress" ? "bg-blue-100 text-blue-800 hover:bg-blue-200" : ""
        }>
          {task.status}
        </Badge>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        <p className="text-xs text-gray-600 mb-3 font-semibold">{getName(opContents, task.contentId)}</p>
        <p className="text-xs text-gray-500 mb-2">Qty: {task.quantity}</p>
        <div className="flex items-center justify-between mt-2 pt-2 border-t text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Target: {task.targetDays} day(s)</span>
          </div>

          <div className="flex gap-1">
            {task.status === "To-Do" && (
              <button onClick={() => moveTask(task.id, "In Progress")} className="p-1 hover:bg-gray-100 rounded text-blue-600" title="Start Task">
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {task.status === "In Progress" && (
              <button onClick={() => moveTask(task.id, "Done")} className="p-1 hover:bg-gray-100 rounded text-green-600" title="Complete Task">
                <CheckCircle2 className="h-4 w-4" />
              </button>
            )}
            {task.status === "Done" && (
              <button onClick={() => moveTask(task.id, "In Progress")} className="p-1 hover:bg-gray-100 rounded text-orange-600" title="Reopen Task">
                <CircleDashed className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex flex-col h-full min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Operator Taskboard</h1>
          <p className="text-gray-500 text-sm">Manage your daily machining operations seamlessly.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-2 rounded-md shadow-sm border">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Viewing As:</span>
          <Select value={selectedDepartmentId} onValueChange={(val) => val && setSelectedDepartmentId(val)}>
            <SelectTrigger className="w-[180px] h-8 text-sm">
              <SelectValue placeholder="Select Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 flex-1 h-full">
        {/* To-Do Column */}
        <div className="flex-1 bg-gray-50 rounded-lg p-4 border flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-700 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gray-400"></span>
              To-Do
            </h2>
            <Badge variant="outline">{todoTasks.length}</Badge>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {todoTasks.map(renderTaskCard)}
            {todoTasks.length === 0 && (
              <div className="text-center text-sm text-gray-400 py-8 border-2 border-dashed rounded-lg">
                No pending tasks for this department
              </div>
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="flex-1 bg-blue-50/30 rounded-lg p-4 border border-blue-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1e3a8a] flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              In Progress
            </h2>
            <Badge className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/80 text-white">{inProgressTasks.length}</Badge>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {inProgressTasks.map(renderTaskCard)}
            {inProgressTasks.length === 0 && (
              <div className="text-center text-sm text-gray-400 py-8 border-2 border-dashed border-blue-200 rounded-lg">
                Drop tasks here to start
              </div>
            )}
          </div>
        </div>

        {/* Done Column */}
        <div className="flex-1 bg-green-50/30 rounded-lg p-4 border border-green-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-green-700 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              Done
            </h2>
            <Badge className="bg-green-600 hover:bg-green-700 text-white">{doneTasks.length}</Badge>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {doneTasks.map(renderTaskCard)}
            {doneTasks.length === 0 && (
              <div className="text-center text-sm text-gray-400 py-8 border-2 border-dashed border-green-200 rounded-lg">
                Completed tasks will appear here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
