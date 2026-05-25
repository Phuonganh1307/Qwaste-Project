import { apiClient } from "./client";

export type FilterData = {
  id: string;
  category: "SHIFT" | "PERIOD";
  nameEn: string;
  nameVi: string;
  shortName: string;
  periodCode: string;
  shiftNumber: string;
  timeRange: string | { range: string; note: string };
  primary: string;
  sortOrder: number;
};

// --- Mock Data ---
const mockData: FilterData[] = [
  { id: "1", category: "SHIFT", nameEn: "Shift 1", nameVi: "Ca 1", shortName: "S1", periodCode: "-", shiftNumber: "1", timeRange: "06:00 - 14:00", primary: "-", sortOrder: 1 },
  { id: "2", category: "SHIFT", nameEn: "Shift 2", nameVi: "Ca 2", shortName: "S2", periodCode: "-", shiftNumber: "2", timeRange: "14:00 - 22:00", primary: "-", sortOrder: 2 },
  { id: "3", category: "SHIFT", nameEn: "Shift 3", nameVi: "Ca 3", shortName: "S3", periodCode: "-", shiftNumber: "3", timeRange: { range: "22:00 - 06:00", note: "Crosses midnight" }, primary: "-", sortOrder: 3 },
  { id: "4", category: "SHIFT", nameEn: "Bin test EN", nameVi: "Bin test VI", shortName: "Test EN", periodCode: "-", shiftNumber: "4", timeRange: "08:00 - 17:00", primary: "-", sortOrder: 4 },
  { id: "5", category: "PERIOD", nameEn: "Today", nameVi: "Hôm nay", shortName: "Today", periodCode: "TODAY", shiftNumber: "-", timeRange: "-", primary: "-", sortOrder: 4 },
  { id: "6", category: "PERIOD", nameEn: "This Week", nameVi: "Tuần này", shortName: "Week", periodCode: "WEEK", shiftNumber: "-", timeRange: "-", primary: "-", sortOrder: 5 },
  { id: "7", category: "PERIOD", nameEn: "This Month", nameVi: "Tháng này", shortName: "Month", periodCode: "MONTH", shiftNumber: "-", timeRange: "-", primary: "-", sortOrder: 6 },
  { id: "8", category: "PERIOD", nameEn: "This Year", nameVi: "Năm nay", shortName: "Year", periodCode: "YEAR", shiftNumber: "-", timeRange: "-", primary: "-", sortOrder: 7 },
  { id: "9", category: "PERIOD", nameEn: "Yesterday", nameVi: "Hôm qua", shortName: "Yesterday", periodCode: "YESTERDAY", shiftNumber: "-", timeRange: "-", primary: "-", sortOrder: 8 },
];

// --- API Service Methods ---

export async function getIndustryFilters(): Promise<FilterData[]> {
  // Uncomment when real backend is ready
  // return apiClient<FilterData[]>('/industry-filters');
  
  return new Promise((resolve) => setTimeout(() => resolve(mockData), 300));
}
