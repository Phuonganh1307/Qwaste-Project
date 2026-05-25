"use client";

import React, { useState, useEffect } from "react";
import { Bell, Search, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function TopNavbar() {
  const [currentDateTime, setCurrentDateTime] = useState<string>("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const days = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
      const dayName = days[now.getDay()];
      
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();
      
      const time = now.toLocaleTimeString("vi-VN", { hour12: false });
      
      setCurrentDateTime(`${dayName}, ${day}/${month}/${year} ${time}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-[#f8fafc] px-4 shadow-sm md:px-6">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
          <div className="flex items-center">
            <span 
              className="text-3xl font-black text-[#4bc4eb] tracking-tighter"
              style={{ fontFamily: 'Arial Black, Impact, "Segoe UI Black", sans-serif', letterSpacing: '-0.05em' }}
            >
              QWaste<sup className="text-sm font-bold ml-0.5" style={{ letterSpacing: 'normal' }}>@</sup>
            </span>
          </div>
      </div>

      <div className="hidden md:flex flex-col text-sm text-gray-600 mr-auto border-l pl-4 border-gray-300">
        <span className="font-semibold text-gray-800">Good afternoon</span>
        <span>Welcome back, Sohome</span>
      </div>
      
      <div className="hidden md:flex text-sm text-gray-600 font-mono">
         {currentDateTime}
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <Button variant="ghost" size="icon" className="text-gray-500">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        
        {/* Theme Toggle Placeholder */}
        <div className="w-10 h-5 bg-gray-200 rounded-full flex items-center px-1">
           <div className="w-4 h-4 bg-white rounded-full shadow"></div>
        </div>

        {/* Language Flag Placeholder */}
        <div className="text-lg" title="English">
          🇬🇧
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 border-l pl-4 border-gray-300">
          <div className="hidden md:flex flex-col items-end text-sm">
            <span className="font-medium text-gray-800">Sohome</span>
            <span className="text-xs text-gray-500">sohome@gmail.com</span>
          </div>
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" alt="Sohome" />
            <AvatarFallback>SH</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
