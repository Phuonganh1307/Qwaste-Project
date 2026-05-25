"use client";

import React from "react";
import { Search, Plus, Eye, Pencil, Trash2, ChevronRight } from "lucide-react";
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

import { getSpaces, SpaceData } from "@/lib/api/space";

export default function SpaceListPage() {
  const [spaces, setSpaces] = React.useState<SpaceData[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchSpaces = async () => {
      try {
        setIsLoading(true);
        const data = await getSpaces();
        setSpaces(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch spaces');
      } finally {
        setIsLoading(false);
      }
    };
    fetchSpaces();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500 animate-pulse">Loading Spaces...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-100 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 md:p-6 border-b border-gray-100 gap-4">
        <h1 className="text-2xl font-semibold text-[#1e3a8a]">Space Management</h1>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search" 
              className="pl-9 bg-gray-50/50 border-gray-200 focus-visible:ring-[#1e3a8a]"
            />
          </div>
          <Button className="bg-[#1e3a8a] hover:bg-blue-800 text-white flex items-center gap-2 px-5">
            <Plus className="h-4 w-4" />
            Add Space
          </Button>
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="rounded-md border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-gray-700 h-12 w-[35%]">Space Name</TableHead>
                <TableHead className="font-semibold text-gray-700 w-[15%]">Space Code</TableHead>
                <TableHead className="font-semibold text-gray-700 w-[15%]">Level</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center w-[15%]">Display Order</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center w-[20%]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {spaces.map((row) => (
                <TableRow key={row.id} className="hover:bg-gray-50/50">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900 text-sm">{row.name}</span>
                      <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-blue-50 text-[#4bc4eb] text-xs font-medium ml-1">
                        {row.count}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm">{row.code}</TableCell>
                  <TableCell>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1e3a8a] text-white">
                      {row.level}
                    </span>
                  </TableCell>
                  <TableCell className="text-center text-gray-600 text-sm">{row.displayOrder}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded bg-green-500 text-white hover:bg-green-600 transition-colors">
                        <Plus className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded bg-[#1e3a8a] text-white hover:bg-blue-800 transition-colors">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 border border-gray-200 rounded bg-gray-50 text-gray-400 hover:bg-gray-100 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-center p-4 border-t border-gray-100 text-sm text-gray-600 gap-4 mt-auto">
        <span>1-9 of 9 items</span>
        <div className="flex items-center gap-1">
          <button className="p-1 px-2 border rounded-l hover:bg-gray-50 disabled:opacity-50" disabled>&lt;</button>
          <button className="p-1 px-3 border-y border-x bg-white border-blue-500 text-blue-600">1</button>
          <button className="p-1 px-2 border rounded-r hover:bg-gray-50 disabled:opacity-50" disabled>&gt;</button>
        </div>
        <div className="flex items-center gap-2">
          <select className="border rounded p-1 px-2 text-sm bg-white outline-none focus:border-[#1e3a8a]">
            <option>10 / trang</option>
            <option>20 / trang</option>
            <option>50 / trang</option>
          </select>
        </div>
      </div>
    </div>
  );
}
