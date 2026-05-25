"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// --- Base Entity Types ---
export type Department = { id: string; name: string; description: string; };
export type User = { id: string; fullName: string; username: string; department: string; status: string; roles: string[]; };
export type Mold = { id: string; name: string; model: string; description: string; };
export type Operation = { id: string; name: string; description: string; };
export type OperationContent = { id: string; name: string; targetDays: string; department: string; description: string; };
export type MachineType = { id: string; name: string; description: string; };
export type Machine = { id: string; name: string; manufacturer: string; manufacturingCode: string; machineNumber: string; serialNumber: string; assetNumber: string; factoryEntryDate: string; inspectionDate: string; startDateOfUse: string; placeOfUse: string; machineType: string; };

// --- Part 2 & 3 Entity Types ---
export type Template = { id: string; name: string; operationId: string; operationContentIds: string[]; department: string; description: string; };
export type PurchaseOrder = { id: string; poNumber: string; receiptDate: string; customer: string; deliveryRequestDate: string; dateOfFulfillment: string; moldIds: string[]; priority: string; description: string; };
export type Schedule = { id: string; operationId: string; contentId: string; quantity: number; machineTypeId: string; machineId: string; startDate: string; targetDays: number; deadline: string; departmentId: string; userId: string; status: string; };

// --- Part 5 Entity Types ---
export type ErrorMaster = { id: string; code: string; group: string; name: string; description: string; };
export type ErrorLog = { id: string; machineId: string; timestamp: string; errorId: string; reason: string; detail: string; };
export type MaintenanceCheck = { id: string; name: string; description: string; };
export type MaintenanceLog = { id: string; timestamp: string; checkId: string; machineId: string; criteriaAssessment: string; checkingMethod: string; result: string; note: string; };

// --- Context State Type ---
type MasterDataContextType = {
  departments: Department[]; setDepartments: React.Dispatch<React.SetStateAction<Department[]>>;
  users: User[]; setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  molds: Mold[]; setMolds: React.Dispatch<React.SetStateAction<Mold[]>>;
  operations: Operation[]; setOperations: React.Dispatch<React.SetStateAction<Operation[]>>;
  opContents: OperationContent[]; setOpContents: React.Dispatch<React.SetStateAction<OperationContent[]>>;
  machineTypes: MachineType[]; setMachineTypes: React.Dispatch<React.SetStateAction<MachineType[]>>;
  machines: Machine[]; setMachines: React.Dispatch<React.SetStateAction<Machine[]>>;
  templates: Template[]; setTemplates: React.Dispatch<React.SetStateAction<Template[]>>;
  purchaseOrders: PurchaseOrder[]; setPurchaseOrders: React.Dispatch<React.SetStateAction<PurchaseOrder[]>>;
  schedules: Schedule[]; setSchedules: React.Dispatch<React.SetStateAction<Schedule[]>>;
  errorMasters: ErrorMaster[]; setErrorMasters: React.Dispatch<React.SetStateAction<ErrorMaster[]>>;
  errorLogs: ErrorLog[]; setErrorLogs: React.Dispatch<React.SetStateAction<ErrorLog[]>>;
  maintenanceChecks: MaintenanceCheck[]; setMaintenanceChecks: React.Dispatch<React.SetStateAction<MaintenanceCheck[]>>;
  maintenanceLogs: MaintenanceLog[]; setMaintenanceLogs: React.Dispatch<React.SetStateAction<MaintenanceLog[]>>;
};

const MasterDataContext = createContext<MasterDataContextType | undefined>(undefined);

export const useMasterData = () => {
  const context = useContext(MasterDataContext);
  if (!context) throw new Error("useMasterData must be used within a MasterDataProvider");
  return context;
};

// --- Mock Initial Data ---
const initialDepartments: Department[] = [
  { id: "1", name: "Design", description: "Product Design and Modeling" },
  { id: "2", name: "CAM", description: "Computer Aided Manufacturing" },
  { id: "3", name: "CNC", description: "CNC Machining Operations" },
];
const initialUsers: User[] = [
  { id: "1", fullName: "John Doe", username: "jdoe", department: "CNC", status: "Active", roles: ["Operator"] },
];
const initialMolds: Mold[] = [
  { id: "1", name: "Core Mold A", model: "MD-2026-X", description: "Standard Core Mold" },
];
const initialOperations: Operation[] = [
  { id: "1", name: "Milling", description: "3-Axis Milling" },
];
const initialOperationContents: OperationContent[] = [
  { id: "1", name: "Rough Milling", targetDays: "2", department: "CNC", description: "Initial material removal" },
];
const initialMachineTypes: MachineType[] = [
  { id: "1", name: "3-Axis CNC", description: "Standard 3-axis milling machine" },
];
const initialMachines: Machine[] = [
  { id: "1", name: "Milling A1", manufacturer: "Nanxing", manufacturingCode: "NX-200", machineNumber: "M-01", serialNumber: "SN-123", assetNumber: "A-001", factoryEntryDate: "2023-01-01", inspectionDate: "2023-01-05", startDateOfUse: "2023-01-10", placeOfUse: "Zone A", machineType: "3-Axis CNC" },
];
const initialErrorMasters: ErrorMaster[] = [
  { id: "1", code: "E-001", group: "Spindle", name: "Spindle Overload", description: "Spindle load exceeded 120%" },
  { id: "2", code: "E-002", group: "Coolant", name: "Coolant Pressure Low", description: "Pressure below 2 bar" },
];
const initialMaintenanceChecks: MaintenanceCheck[] = [
  { id: "1", name: "Daily Spindle Lubrication", description: "Check and fill spindle lubrication oil." },
];

export const MasterDataProvider = ({ children }: { children: ReactNode }) => {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [molds, setMolds] = useState<Mold[]>(initialMolds);
  const [operations, setOperations] = useState<Operation[]>(initialOperations);
  const [opContents, setOpContents] = useState<OperationContent[]>(initialOperationContents);
  const [machineTypes, setMachineTypes] = useState<MachineType[]>(initialMachineTypes);
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  
  const [templates, setTemplates] = useState<Template[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const [errorMasters, setErrorMasters] = useState<ErrorMaster[]>(initialErrorMasters);
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([]);
  const [maintenanceChecks, setMaintenanceChecks] = useState<MaintenanceCheck[]>(initialMaintenanceChecks);
  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>([]);

  return (
    <MasterDataContext.Provider value={{
      departments, setDepartments,
      users, setUsers,
      molds, setMolds,
      operations, setOperations,
      opContents, setOpContents,
      machineTypes, setMachineTypes,
      machines, setMachines,
      templates, setTemplates,
      purchaseOrders, setPurchaseOrders,
      schedules, setSchedules,
      errorMasters, setErrorMasters,
      errorLogs, setErrorLogs,
      maintenanceChecks, setMaintenanceChecks,
      maintenanceLogs, setMaintenanceLogs
    }}>
      {children}
    </MasterDataContext.Provider>
  );
};
