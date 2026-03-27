import React, { useState } from 'react';
import { Search, Plus, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Files, MoreVertical } from 'lucide-react';

const Card = ({ title, desc, date }) => (
  <div className="bg-white border border-gray-100 rounded-[10px] p-[22px] shadow-sm hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:border-gray-200 transition-all duration-300 flex flex-col h-[230px]">
    <div className="flex justify-between items-start mb-[14px]">
      <h3 className="font-extrabold text-[15px] text-gray-800 tracking-tight">{title}</h3>
      <button className="text-gray-400 hover:text-gray-600 transition-colors -mr-2"><MoreVertical size={18} /></button>
    </div>
    <p className="text-[13px] text-gray-500 mb-6 leading-[1.65] flex-1">
      {desc}
    </p>
    <div className="pt-5 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400 font-semibold tracking-wide uppercase">
      <span>Created On: {date}</span>
    </div>
  </div>
);

const KnowledgeBase = ({ onOpenDrawer, isDrawerOpen }) => {
  // Screen 1: Home screen for Knowledge Base (Populated Grid)
  // When 'Create New' form is open, we display the Empty State (No Knowledge Bases Found) as mapped to the screenshots.
  const hasData = !isDrawerOpen;

  const cards = Array(6).fill({
    title: 'Test',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  });

  return (
    <div className="h-full flex flex-col pt-8 pb-5 px-10 max-w-[1400px] mx-auto w-full">
      {/* Header section w/ Title, Search, and Create Btn */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 sm:gap-0 mb-8 shrink-0">
        <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Knowledge Base</h1>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
          <div className="relative group w-full sm:w-auto">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full sm:w-[280px] bg-white border border-gray-200 text-gray-700 placeholder-gray-400 rounded-md py-[8px] pl-10 pr-4 text-[13px] focus:outline-none focus:ring-[1.5px] focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm focus:shadow"
            />
          </div>
          <button 
            onClick={onOpenDrawer}
            className="flex items-center justify-center gap-1.5 bg-[#4F46E5] hover:bg-[#4338ca] text-white px-5 py-[9px] rounded-[6px] text-[13px] font-medium shadow-[0_1px_3px_rgba(79,70,229,0.2)] hover:shadow-md transition-all active:scale-[0.98] whitespace-nowrap"
          >
            <Plus size={16} className="opacity-90 stroke-[2.5px]" />
            Create New
          </button>
        </div>
      </div>

      {hasData ? (
        /* Grid Area (Populated State) */
        <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 -mr-2 pb-4 scrollbar-thin">
          <div className="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <Card key={i} {...card} />
            ))}
          </div>
        </div>
      ) : (
        /* Empty State Area */
        <div className="flex-1 flex flex-col bg-gray-200/40 border border-gray-200/70 rounded-xl items-center justify-center min-h-[400px] mb-4 overflow-hidden relative">
          <div className="flex flex-col items-center justify-center opacity-80 mt-[-20px]">
             {/* Large custom files icon replicating screenshot exactly */}
            <svg width="100" height="100" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400 mb-6 drop-shadow-sm opacity-90">
              <rect x="25" y="45" width="55" height="60" rx="14" stroke="currentColor" strokeWidth="6"/>
              <path d="M45 15 C 45 7.268 51.268 1 59 1 L 75 1 L 99 25 L 99 61 C 99 68.732 92.732 75 85 75 L 45 75" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M75 1 L 75 15 C 75 20.5228 79.4772 25 85 25 L 99 25" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-[14px] text-gray-500 font-semibold tracking-wide">
              No Knowledge Bases Found
            </p>
          </div>
        </div>
      )}

      {/* Footer / Pagination */}
      <div className="mt-2 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 text-[13px] text-gray-600 user-select-none shrink-0 font-medium">
        <div className="text-gray-900 font-semibold tracking-wide w-full sm:w-auto text-center sm:text-left">
          {hasData ? '6 rows' : '0 row(s)'}
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-gray-600">Rows per page</span>
            <button className="flex items-center justify-between w-[52px] bg-white border border-gray-200 px-2.5 py-1.5 rounded-[6px] hover:border-gray-300 transition-colors shadow-sm">
              <span className="text-gray-700">10</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="text-gray-600">
              {hasData ? 'page 1 of 1' : 'page 0 of 0'}
            </div>
            <div className="flex items-center gap-1.5">
              <button disabled className="p-1.5 text-gray-400 bg-white border border-gray-200 rounded-[6px] transition-colors opacity-50 shadow-sm"><ChevronsLeft size={15} strokeWidth={2.5} /></button>
              <button disabled className="p-1.5 text-gray-400 bg-white border border-gray-200 rounded-[6px] transition-colors opacity-50 shadow-sm"><ChevronLeft size={15} strokeWidth={2.5} /></button>
              <button disabled={!hasData} className="p-1.5 text-gray-400 bg-white border border-gray-200 rounded-[6px] hover:border-gray-300 hover:text-gray-600 transition-colors shadow-sm disabled:opacity-50"><ChevronRight size={15} strokeWidth={2.5} /></button>
              <button disabled={!hasData} className="p-1.5 text-gray-400 bg-white border border-gray-200 rounded-[6px] hover:border-gray-300 hover:text-gray-600 transition-colors shadow-sm disabled:opacity-50"><ChevronsRight size={15} strokeWidth={2.5} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
