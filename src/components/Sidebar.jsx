import React from 'react';
import { 
  Bot, Box, Library, BookOpen, LayoutDashboard, Database, Repeat, 
  Workflow, PlayCircle, Shield, Key, Users, Blocks 
} from 'lucide-react';

const NavSection = ({ title, children }) => (
  <div className="mb-[26px]">
    <div className="text-[11px] font-bold text-gray-500 mb-[6px] px-[18px] tracking-[0.05em] uppercase font-sans">
      {title}
    </div>
    <div className="space-y-[3px]">{children}</div>
  </div>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <button
    className={`w-full flex items-center gap-[13px] px-[18px] py-[8px] text-[13px] font-medium rounded-r-full transition-all duration-200 border-l-[3px] ${
      active 
        ? 'bg-indigo-50/70 text-indigo-700 border-primary' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-transparent hover:border-gray-200'
    }`}
  >
    <Icon size={17} className={`${active ? 'text-primary' : 'text-gray-400 stroke-[2px]'}`} />
    {label}
  </button>
);

const Sidebar = ({ className = '' }) => {
  return (
    <aside className={`w-[245px] h-full overflow-y-auto border-r border-gray-100 bg-white py-6 shrink-0 custom-scrollbar ${className}`}>
      <NavSection title="MY PROJECTS">
        <NavItem icon={Bot} label="Agents" />
        <NavItem icon={Box} label="AI Models" />
        <NavItem icon={Library} label="Library" />
      </NavSection>

      <NavSection title="ORCHESTRATOR">
        <NavItem icon={LayoutDashboard} label="Published" />
        <NavItem icon={Database} label="Machines" />
        <NavItem icon={Repeat} label="Queues" />
        <NavItem icon={Workflow} label="Triggers" />
        <NavItem icon={PlayCircle} label="Jobs" />
        <NavItem icon={Workflow} label="Executions" />
        <NavItem icon={Shield} label="Vault" />
        <NavItem icon={BookOpen} label="Knowledge Base" active />
        <NavItem icon={Key} label="Key Store" />
      </NavSection>

      <NavSection title="ADMIN">
        <NavItem icon={Users} label="Tenant" />
        <NavItem icon={Blocks} label="Integrations" />
      </NavSection>
      
      {/* Spacer to allow scrolling past the very bottom items comfortably */}
      <div className="h-8" />
    </aside>
  );
};

export default Sidebar;
