import React, { useState } from 'react';
import TopHeader from './components/TopHeader';
import Sidebar from './components/Sidebar';
import KnowledgeBase from './components/KnowledgeBase';
import CreateDrawer from './components/CreateDrawer';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white font-sans text-gray-900">
      <TopHeader />
      <div className="flex flex-1 overflow-hidden pt-3">
        <Sidebar className="hidden md:block" />
        <main className="flex-1 overflow-auto bg-white relative rounded-tl-xl border-t border-l border-gray-100 shadow-[inset_4px_4px_20px_-4px_rgba(0,0,0,0.02)]">
          <KnowledgeBase onOpenDrawer={() => setIsDrawerOpen(true)} isDrawerOpen={isDrawerOpen} />
          
          {/* Backdrop */}
          {isDrawerOpen && (
            <div 
              className="fixed inset-0 bg-[#0F172A]/40 z-40 transition-opacity backdrop-blur-[1px]" 
              onClick={() => setIsDrawerOpen(false)} 
            />
          )}

          {/* Sliding Drawer */}
          <div className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white shadow-[0_0_40px_rgba(0,0,0,0.1)] z-50 transform transition-transform duration-300 ease-out border-l border-gray-100/50 flex flex-col ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <CreateDrawer onClose={() => setIsDrawerOpen(false)} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
