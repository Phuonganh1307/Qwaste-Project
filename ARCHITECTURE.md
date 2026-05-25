# System Architecture & Backend Integration Guide

This document outlines the frontend architecture of the **Sandy Project** (Industry Innovation Center 4.0 Dashboard) and details the API contracts required from the backend team to fully operationalize the application.

---

## 1. Frontend Architecture Overview

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + PostCSS
- **UI Components**: custom components built on top of [shadcn/ui] and [lucide-react] for icons.
- **State Management**: React hooks (`useState`, `useEffect`) and optimistic UI updates for task boards.

### 1.1 API Service Layer
The frontend abstracts all backend communications through a centralized API client located at `src/lib/api/client.ts`. 
- **Base URL**: Configured via the `NEXT_PUBLIC_API_URL` environment variable.
- **Headers**: All requests automatically append `Content-Type: application/json`.
- **Error Handling**: Non-2xx responses throw standardized `ApiError` exceptions.

---

## 2. API Endpoints & Data Contracts

The frontend is currently decoupled and uses a simulated service layer. To connect the backend, implement the following REST endpoints matching these JSON data structures.

### 2.1 Factory Overview

#### `GET /api/factory/kpis`
Fetches the top-level Key Performance Indicators for the factory dashboard.
**Response Body**:
```typescript
{
  "energyConsumption": string; // e.g., "17,777,161,603.771"
  "totalRunTime": string;      // e.g., "93h41m"
  "totalStopTime": string;     // e.g., "33h36m"
  "totalErrorTime": string;    // e.g., "8h18m"
}
```

#### `GET /api/factory/machines`
Fetches the list of active machines and their current statuses.
**Response Body**: `Array<Machine>`
```typescript
{
  "id": string;
  "code": string;            // e.g., "X1THL01M01"
  "name": string;            // e.g., "Máy CNC Nesting 01"
  "subCode": string;         // e.g., "X1TH-CNC-N01-MP1"
  "onlineDuration": string;  // e.g., "7h34m"
  "offlineDuration": string; // e.g., "0h25m"
  "operatorCount": number;   // e.g., 2
  "productionCount": number; // e.g., 467
}
```

---

### 2.2 Operator Kanban (Task Management)

#### `GET /api/tasks`
Fetches the daily machining operations for the operator task board.
**Response Body**: `Array<Task>`
```typescript
{
  "id": string;
  "operationName": string;   // e.g., "Phay thô"
  "contentName": string;     // e.g., "Gia công bề mặt A"
  "targetDays": number;      // e.g., 2
  "status": "todo" | "in-progress" | "done";
}
```

#### `PATCH /api/tasks/:taskId/status`
Updates the status of a specific task when it is moved on the Kanban board.
**Request Body**:
```typescript
{
  "status": "todo" | "in-progress" | "done"
}
```
**Response Body**: `Task` (Returns the updated task object).

---

### 2.3 Space Management

#### `GET /api/spaces`
Fetches the hierarchical list of factory spaces.
**Response Body**: `Array<Space>`
```typescript
{
  "id": string;
  "name": string;           // e.g., "Lộc test"
  "count": number;          // Child item count or associated machine count
  "code": string;           // e.g., "LOC-321"
  "level": string;          // e.g., "Factory (L1)"
  "displayOrder": number;   // Sorting order
}
```

---

### 2.4 Staff & Industry Filters

#### `GET /api/industry-filters`
Fetches the configuration list for Shifts and Time Periods.
**Response Body**: `Array<FilterData>`
```typescript
{
  "id": string;
  "category": "SHIFT" | "PERIOD";
  "nameEn": string;         // e.g., "Shift 1"
  "nameVi": string;         // e.g., "Ca 1"
  "shortName": string;      // e.g., "S1"
  "periodCode": string;     // e.g., "WEEK" or "-"
  "shiftNumber": string;    // e.g., "1" or "-"
  
  // timeRange can be a simple string or an object with a note
  "timeRange": string | { 
    "range": string;        // e.g., "22:00 - 06:00"
    "note": string;         // e.g., "Crosses midnight"
  };
  
  "primary": string;
  "sortOrder": number;
}
```

---

## 3. Implementation Notes for Backend Team

1. **Authentication**: 
   - Ensure endpoints are secured. Once JWT or session-based auth is configured on the backend, the frontend team will update `src/lib/api/client.ts` to attach the `Authorization: Bearer <token>` headers to all outgoing requests.
2. **CORS**: 
   - Ensure Cross-Origin Resource Sharing (CORS) is enabled on the backend server for the frontend's local development port (typically `http://localhost:3000`) and the production domain.
3. **Pagination & Filtering**:
   - Currently, tables like Space Management and Industry Filters fetch all data at once. As the dataset grows, the backend should implement pagination (`?page=1&limit=10`) and search query parameters (`?q=keyword`). The frontend components are already structured to easily accommodate these query parameters.
4. **Dates and Times**:
   - Time durations (e.g., `93h41m`) are currently expected as pre-formatted strings. If the backend prefers to send raw milliseconds or timestamps, please coordinate with the frontend team so we can write parsers/formatters in the `client.ts` layer.
