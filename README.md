# Qwaste Factory OS Prototype 🏭

A modern, real-time web application prototype designed to streamline factory production, planning, operations, and IoT maintenance. This platform connects administrative oversight directly to the workshop floor, eliminating manual paperwork and providing deep visibility into production efficiency.

## 🌟 Key Features

### 1. Master Data Configuration
Standardize foundational factory data to enable quick setups without repetitive manual input:
- **Department Master:** Organize operations (Design, CAM, CNC, EDM, QA/QC, etc.) to securely group personnel and filter task boards.
- **User Permissions:** Role-based access control ensuring operators only see their team's tasks, while management oversees the entire factory.
- **Mold & Machine Master:** Track physical assets, machine numbers, serial numbers, and lifecycle history.
- **Operation Master:** Define standardized production steps (e.g., "Heat Treatment") and content.

### 2. Template Process Builder
Combine detailed operational contents into reusable templates. When a factory receives a new mold structure, Production Managers can apply complex, multi-step workflows with a single click, saving hours of manual data entry.

### 3. PO & Planning Phase
- **PO Management:** Connect multiple distinct mold codes to a single customer Purchase Order. Track overall delivery deadlines, priority, and revenue easily.
- **Production Scheduling:** A powerful spreadsheet interface to assign jobs to specific machines and personnel. Move tasks seamlessly from *To-Do* to *In Progress* to *Done* or *Delayed*.

### 4. Operator Kanban Taskboard
A streamlined interface built for the workshop floor. 
- Auto-filters exact job contents based on the logged-in user's department (e.g., the CNC team only sees milling tasks).
- Intuitive drag-and-drop workflow to pull job statuses to completion, feeding live data back to the planning department.

### 5. IoT & Maintenance System
Direct digital integration for equipment lifecycle management:
- **Real-time Error Logging:** Tablet-friendly screens for Machine Operators to instantly log sudden machine stoppages. Automatically registers Error Codes and alerts repair teams.
- **Maintenance Execution Logs:** Empower Maintenance Engineers to log periodic inspections, criteria assessments, and NG (No Good) asset depreciation flags.

## 💻 Technology Stack
- **Framework:** Next.js (App Router) & React 
- **Styling:** Tailwind CSS
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) & Radix UI
- **Icons:** Lucide React
- **Architecture:** Context-driven Global State Management for real-time reactivity across modules.

## 🚀 Getting Started

First, install the required dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. You can navigate through the entire prototype using the main left sidebar. 

## 📝 Demo Walkthrough
1. Navigate to **RBAC Management > Master Data** to configure users and machines.
2. Create a standardized workflow in **Template Builder**.
3. Schedule new tasks in **Planning > Production Scheduling**.
4. Log in as an operator and pull your assigned tasks to "Done" in **Tasks > Operator Kanban**.
5. Log a simulated machine malfunction under **Tasks > Error Logging** and see it instantly populate the live history feed.
