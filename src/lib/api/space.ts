import { apiClient } from "./client";

export type SpaceData = {
  id: string;
  name: string;
  count: number;
  code: string;
  level: string;
  displayOrder: number;
};

// --- Mock Data ---
const mockData: SpaceData[] = [
  { id: "1", name: "Lộc test", count: 2, code: "LOC-321", level: "Factory (L1)", displayOrder: 1 },
  { id: "2", name: "AMC11", count: 1, code: "A123", level: "Factory (L1)", displayOrder: 1 },
  { id: "3", name: "Huy01", count: 1, code: "HUY01", level: "Factory (L1)", displayOrder: 1 },
  { id: "4", name: "Tan Test Factory 1", count: 2, code: "TANF1", level: "Factory (L1)", displayOrder: 1 },
  { id: "5", name: "Thuận Hưng", count: 5, code: "TH", level: "Factory (L1)", displayOrder: 1 },
  { id: "6", name: "Yên Sơn", count: 14, code: "YS", level: "Factory (L1)", displayOrder: 2 },
  { id: "7", name: "Thái Bình", count: 4, code: "TB", level: "Factory (L1)", displayOrder: 3 },
  { id: "8", name: "Chiêm Hoá", count: 4, code: "CH", level: "Factory (L1)", displayOrder: 4 },
  { id: "9", name: "Hà Giang", count: 4, code: "HG", level: "Factory (L1)", displayOrder: 5 },
];

// --- API Service Methods ---

export async function getSpaces(): Promise<SpaceData[]> {
  // Uncomment when real backend is ready
  // return apiClient<SpaceData[]>('/spaces');
  
  return new Promise((resolve) => setTimeout(() => resolve(mockData), 400));
}
