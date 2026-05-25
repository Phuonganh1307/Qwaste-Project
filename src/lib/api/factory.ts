import { apiClient } from "./client";

export type Machine = {
  id: string;
  code: string;
  name: string;
  subCode: string;
  onlineDuration: string;
  offlineDuration: string;
  operatorCount: number;
  productionCount: number;
};

export type FactoryKPIs = {
  energyConsumption: string;
  totalRunTime: string;
  totalStopTime: string;
  totalErrorTime: string;
};

// --- Mock Data ---
const mockMachines: Machine[] = [
  { id: "m1", code: "X1THL01M01", name: "Máy CNC Nesting 01", subCode: "X1TH-CNC-N01-MP1", onlineDuration: "7h34m", offlineDuration: "0h25m", operatorCount: 2, productionCount: 467 },
  { id: "m2", code: "X1THL01M02", name: "Máy CNC Nesting 02", subCode: "X1TH-CNC-N02-MP1", onlineDuration: "7h59m", offlineDuration: "0h", operatorCount: 12, productionCount: 483 },
  { id: "m3", code: "X1THL01M03", name: "Máy 03", subCode: "X1TH-AUC-N03-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 1, productionCount: 289 },
  { id: "m4", code: "X1THL01M04", name: "Máy Dán cạnh Nanxing", subCode: "X1TH-NAN-X01-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 2, productionCount: 399 },
  { id: "m5", code: "X1THL01M05", name: "Máy Dán cạnh vát 45 độ", subCode: "X1TH-GLUE-D01-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 1, productionCount: 0 },
  { id: "m6", code: "X1THL01M06", name: "Máy Dán cạnh đôi Nanxing 01", subCode: "X1TH-NAN-X02-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 1, productionCount: 529 },
  { id: "m7", code: "X1THL01M07", name: "Máy Dán cạnh đôi Nanxing 02", subCode: "X1TH-NAN-X03-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 1, productionCount: 451 },
  { id: "m8", code: "X1THL01M08", name: "Máy CNC 6 đầu", subCode: "X1TH-CNC-S01-MP1", onlineDuration: "8h", offlineDuration: "0h", operatorCount: 3, productionCount: 449 },
];

const mockKPIs: FactoryKPIs = {
  energyConsumption: "17,777,161,603.771",
  totalRunTime: "93h41m",
  totalStopTime: "33h36m",
  totalErrorTime: "8h18m",
};

// --- API Service Methods ---

export async function getFactoryKPIs(): Promise<FactoryKPIs> {
  // Uncomment the below lines when the real backend is ready
  // return apiClient<FactoryKPIs>('/factory/kpis');
  
  // Simulated delay for UI loading states
  return new Promise((resolve) => setTimeout(() => resolve(mockKPIs), 600));
}

export async function getMachines(): Promise<Machine[]> {
  // Uncomment the below lines when the real backend is ready
  // return apiClient<Machine[]>('/factory/machines');
  
  return new Promise((resolve) => setTimeout(() => resolve(mockMachines), 800));
}
