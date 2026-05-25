import { apiClient } from "./client";

export type TaskStatus = "todo" | "in-progress" | "done";

export type Task = {
  id: string;
  operationName: string;
  contentName: string;
  targetDays: number;
  status: TaskStatus;
};

// --- Mock Data ---
// We keep this outside the function so updates persist in memory while dev server is running
let mockTasks: Task[] = [
  {
    id: "t1",
    operationName: "Phay thô",
    contentName: "Gia công bề mặt A",
    targetDays: 2,
    status: "todo",
  },
  {
    id: "t2",
    operationName: "Khoan lỗ",
    contentName: "Khoan 4 lỗ định vị",
    targetDays: 1,
    status: "todo",
  },
  {
    id: "t3",
    operationName: "Phay tinh",
    contentName: "Hoàn thiện rãnh trượt",
    targetDays: 3,
    status: "in-progress",
  },
  {
    id: "t4",
    operationName: "Mài phẳng",
    contentName: "Mài đế khuôn",
    targetDays: 1,
    status: "done",
  },
  {
    id: "t5",
    operationName: "Kiểm tra",
    contentName: "Đo CMM",
    targetDays: 1,
    status: "done",
  },
];

// --- API Service Methods ---

export async function getTasks(): Promise<Task[]> {
  // Uncomment when real backend is ready
  // return apiClient<Task[]>('/tasks');
  
  return new Promise((resolve) => setTimeout(() => resolve([...mockTasks]), 500));
}

export async function updateTaskStatus(taskId: string, newStatus: TaskStatus): Promise<Task> {
  // Uncomment when real backend is ready
  // return apiClient<Task>(`/tasks/${taskId}/status`, {
  //   method: 'PATCH',
  //   body: JSON.stringify({ status: newStatus })
  // });
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const taskIndex = mockTasks.findIndex(t => t.id === taskId);
      if (taskIndex > -1) {
        mockTasks[taskIndex] = { ...mockTasks[taskIndex], status: newStatus };
        resolve(mockTasks[taskIndex]);
      } else {
        reject(new Error("Task not found"));
      }
    }, 300);
  });
}
