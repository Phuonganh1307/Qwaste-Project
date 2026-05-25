"use client";

import React, { useState } from "react";
import { Search, Plus, Eye, Edit, Trash2, Link as LinkIcon, Settings2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Machine = {
  id: string;
  code: string;
  name: string;
  description: string;
  space: string;
  propertyCode: string;
  power: string;
  status: "Active" | "Inactive";
};

const mockMachines: Machine[] = [
  {
    id: "1",
    code: "#X6YS-CNC3-A0...",
    name: "Máy CNC 3 Trục 01",
    description: "X6YS - CTRL X CORE - MÁY 3",
    space: "Mộng Âm",
    propertyCode: "555555",
    power: "10 kW",
    status: "Active",
  },
  {
    id: "2",
    code: "#X6YS-CNC16-A...",
    name: "Máy CNC 16 Trục 04",
    description: "X6YS - CTRL X CORE - MÁY 2",
    space: "Mộng Âm",
    propertyCode: "Hhchcc",
    power: "99999999...",
    status: "Active",
  },
  {
    id: "3",
    code: "#X6YS-CNC03-A...",
    name: "Máy CNC 3 Trục 02",
    description: "X6YS - CTRL X CORE - MÁY 4",
    space: "Mộng Âm",
    propertyCode: "Not Available",
    power: "10 kW",
    status: "Active",
  },
  {
    id: "4",
    code: "#X6YS-CNC03-A...",
    name: "Máy CNC 3 Trục 03",
    description: "X6YS - CTRL X CORE - MÁY 5",
    space: "Mộng Âm",
    propertyCode: "Not Available",
    power: "10 kW",
    status: "Active",
  },
  {
    id: "5",
    code: "#X6YS-CNC16-A...",
    name: "Máy CNC 16 Trục 05",
    description: "X6YS - CTRL X CORE - MÁY 1",
    space: "Mộng Âm",
    propertyCode: "11.23.0010",
    power: "10 kW",
    status: "Active",
  },
];

export default function MachineListPage() {
  return (
    <div className="flex flex-col gap-6 bg-white rounded-lg p-6 shadow-sm border border-gray-100 min-h-[calc(100vh-8rem)]">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
        <h1 className="text-xl font-bold text-[#1e3a8a]">Machine List Management</h1>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Search machine list by..."
              className="pl-8 bg-gray-50 border-gray-200"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Select defaultValue="yenson">
              <SelectTrigger className="w-[120px] bg-gray-50 border-gray-200">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yenson">Yên Sơn</SelectItem>
                <SelectItem value="thuanhung">Thuận Hưng</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="xuong6">
              <SelectTrigger className="w-[160px] bg-green-50 border-green-200 text-green-700 font-medium">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="xuong6">Yên Sơn Xưởng 6</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="mongam">
              <SelectTrigger className="w-[120px] bg-[#1e3a8a]/10 border-[#1e3a8a]/20 text-[#1e3a8a] font-medium">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mongam">Mộng Âm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white shadow-sm whitespace-nowrap">
            <Plus className="mr-2 h-4 w-4" /> Add Machine
          </Button>
        </div>
      </div>

      {/* Sub Header */}
      <div className="flex items-center justify-between text-sm text-gray-500 py-2">
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-[#1e3a8a]" />
          <span className="font-medium text-gray-700">7 machines</span>
        </div>
        <div className="flex items-center gap-2">
           {/* Active filters display */}
        </div>
      </div>

      {/* Data Table */}
      <div className="border rounded-md overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/80">
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-semibold text-gray-700">Machine Code</TableHead>
              <TableHead className="font-semibold text-gray-700">Machine Image</TableHead>
              <TableHead className="font-semibold text-gray-700">Machine Name</TableHead>
              <TableHead className="font-semibold text-gray-700">Description</TableHead>
              <TableHead className="font-semibold text-gray-700">Space</TableHead>
              <TableHead className="font-semibold text-gray-700">Property Code</TableHead>
              <TableHead className="font-semibold text-gray-700">Power</TableHead>
              <TableHead className="font-semibold text-gray-700">Status</TableHead>
              <TableHead className="font-semibold text-gray-700 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMachines.map((machine) => (
              <TableRow key={machine.id} className="hover:bg-blue-50/30 transition-colors">
                <TableCell className="font-medium">{machine.code}</TableCell>
                <TableCell>
                  <div className="w-12 h-12 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-gray-400">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                </TableCell>
                <TableCell className="font-medium text-gray-900">{machine.name}</TableCell>
                <TableCell className="text-gray-500">{machine.description}</TableCell>
                <TableCell>
                  <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded">
                    {machine.space}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-[#1e3a8a]">{machine.propertyCode}</span>
                </TableCell>
                <TableCell>
                  <span className="px-2 py-1 text-xs font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded">
                    {machine.power}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded">
                    {machine.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-[#1e3a8a] hover:bg-blue-50">
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white bg-[#1e3a8a] hover:bg-[#1e3a8a]/90">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white bg-red-500 hover:bg-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-4 text-sm text-gray-500">
        <div>1-7 of 7 items</div>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
              {"<"}
           </Button>
           <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-blue-50 text-[#1e3a8a] border-[#1e3a8a]/30">
              1
           </Button>
           <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
              {">"}
           </Button>
           <Select defaultValue="10">
              <SelectTrigger className="w-[80px] h-8 text-xs bg-gray-50">
                <SelectValue placeholder="10 / page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 / page</SelectItem>
                <SelectItem value="20">20 / page</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </div>
    </div>
  );
}
