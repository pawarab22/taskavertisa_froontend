import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const TopHeader = () => {
  return (
    <div className="p-3 pb-0 z-10 relative bg-[#FAFAFA]">
      <header className="h-[64px] bg-[#1E1B4B] rounded-xl flex items-center justify-between px-6 text-white shrink-0 shadow-sm w-full">
        {/* Left side: Logo and Dropdown */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 font-semibold text-[18px] tracking-wide">
            {/* Logo Icon - Avertisa 'a' shape (ring + curved stem) */}
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-0.5 text-[#6366F1]">
              <circle cx="10" cy="17" r="4.5" stroke="currentColor" strokeWidth="3.5" />
              <path d="M 11 8 Q 16 7, 18 11 L 22 21" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <span className="font-sans tracking-wide">Worcspace</span>
          </div>
          <button className="flex items-center gap-2 text-[13px] bg-[#2C285A] hover:bg-[#342F6B] px-3.5 py-1.5 rounded-lg transition-colors font-medium text-white shadow-sm">
            Worcspace 1 <ChevronDown size={14} className="text-gray-400" />
          </button>
        </div>

        {/* Center: Global Search */}
        <div className="flex-1 flex justify-center px-8 sm:flex hidden">
          <div className="relative group w-full max-w-[500px]">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#818CF8] transition-colors" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-[#2C285A] border border-transparent hover:bg-[#342F6B] text-white placeholder-gray-400 rounded-lg py-[9px] pl-11 pr-12 text-[14px] focus:outline-none focus:bg-[#342F6B] focus:ring-1 focus:ring-[#818CF8]/50 transition-all shadow-inner"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
              <span className="text-[11px] text-gray-400 font-medium bg-[#1E1B4B] px-1.5 py-0.5 rounded shadow-sm border border-[#342F6B]">⌘K</span>
            </div>
          </div>
        </div>

        {/* Right side: Actions & Profile */}
        <div className="flex items-center gap-5">
          <button className="relative text-gray-300 hover:text-white transition-colors">
            <Bell size={20} />
            <span className="absolute -top-0.5 right-[1px] w-[8px] h-[8px] bg-[#4F46E5] rounded-full border border-[#1E1B4B]"></span>
          </button>
          <button className="w-8 h-8 rounded-full bg-[#4F46E5] hover:bg-[#4338ca] flex items-center justify-center text-[13px] font-bold shadow-sm transition-all focus:ring-2 focus:ring-[#818CF8] text-white">
            GK
          </button>
        </div>
      </header>
    </div>
  );
};

export default TopHeader;
