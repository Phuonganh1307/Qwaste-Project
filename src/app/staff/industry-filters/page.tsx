"use client";

import React from "react";
import { Search, Plus, Eye, Pencil, Trash2, ArrowUpDown } from "lucide-react";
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

import { getIndustryFilters, FilterData } from "@/lib/api/industryFilters";

export default function IndustryFiltersPage() {
  const [filters, setFilters] = React.useState<FilterData[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchFilters = async () => {
      try {
        setIsLoading(true);
        const data = await getIndustryFilters();
        setFilters(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch industry filters');
      } finally {
        setIsLoading(false);
      }
    };
    fetchFilters();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500 animate-pulse">Loading Filters...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-100 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 md:p-6 border-b border-gray-100 gap-4">
        <h1 className="text-2xl font-semibold text-[#1e3a8a]">Industry Filter Management</h1>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name, category..." 
              className="pl-9 bg-gray-50/50 border-gray-200 focus-visible:ring-[#1e3a8a]"
            />
          </div>
          <Button className="bg-[#1e3a8a] hover:bg-blue-800 text-white flex items-center gap-2 px-5">
            <Plus className="h-4 w-4" />
            Add Filter
          </Button>
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="rounded-md border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-gray-700 h-12">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    Category <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-gray-700">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    Name (EN) <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-gray-700">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    Name (VI) <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-gray-700">Short Name</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">Period Code</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">Shift Number</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">Time Range</TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">
                  <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-900">
                    Primary <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">
                  <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-900">
                    Sort Order <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-gray-700 text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filters.map((row) => (
                <TableRow key={row.id} className="hover:bg-gray-50/50">
                  <TableCell>
                    {row.category === "SHIFT" ? (
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide border border-green-200 bg-green-50 text-green-600">
                        SHIFT
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide border border-blue-200 bg-blue-50 text-blue-600">
                        PERIOD
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-gray-900 text-sm">{row.nameEn}</TableCell>
                  <TableCell className="text-gray-600 text-sm">{row.nameVi}</TableCell>
                  <TableCell className="text-gray-600 text-sm">{row.shortName}</TableCell>
                  <TableCell className="text-center text-gray-600 text-sm">{row.periodCode}</TableCell>
                  <TableCell className="text-center text-gray-600 text-sm">{row.shiftNumber}</TableCell>
                  <TableCell className="text-center text-gray-600 text-sm">
                    {typeof row.timeRange === "string" ? (
                      row.timeRange
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <span>{row.timeRange.range}</span>
                        <span className="px-1.5 py-0.5 bg-orange-50 border border-orange-200 text-orange-500 text-[10px] rounded leading-none">
                          {row.timeRange.note}
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-center text-gray-500">{row.primary}</TableCell>
                  <TableCell className="text-center">
                    <div className="inline-flex items-center justify-center w-6 h-6 rounded bg-gray-400 text-white text-xs font-semibold">
                      {row.sortOrder}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded bg-[#1e3a8a] text-white hover:bg-blue-800 transition-colors">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded bg-red-500 text-white hover:bg-red-600 transition-colors">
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
        <span>1-10 of 12 items</span>
        <div className="flex items-center gap-1">
          <button className="p-1 px-2 border rounded-l hover:bg-gray-50 disabled:opacity-50" disabled>&lt;</button>
          <button className="p-1 px-3 border-y border-x bg-white border-blue-500 text-blue-600">1</button>
          <button className="p-1 px-3 border hover:bg-gray-50">2</button>
          <button className="p-1 px-2 border rounded-r hover:bg-gray-50">&gt;</button>
        </div>
        <div className="flex items-center gap-2">
          <select className="border rounded p-1 px-2 text-sm bg-white outline-none focus:border-[#1e3a8a]">
            <option>10 / page</option>
            <option>20 / page</option>
            <option>50 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
}
