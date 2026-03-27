import React from 'react';
import { X, ChevronDown } from 'lucide-react';

const InputField = ({ label, required, type = 'text', placeholder, as: Component = 'input', options = [] }) => (
  <div className="mb-[26px]">
    <label className="block text-[13px] font-bold text-gray-800 mb-2.5 tracking-tight group">
      {label} {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    
    <div className="relative">
      {Component === 'select' ? (
        <React.Fragment>
          <select 
            className="w-full bg-white border border-gray-100 rounded-[8px] py-[11px] pl-3.5 pr-10 text-[13px] text-gray-700 outline-none focus:ring-[1.5px] focus:ring-[#818CF8] focus:border-[#6366F1] transition-all appearance-none cursor-pointer hover:border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.01)]"
          >
            {options.map((opt, i) => <option key={i}>{opt}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </React.Fragment>
      ) : Component === 'textarea' ? (
        <textarea
          placeholder={placeholder}
          rows={4}
          className="w-full bg-white border border-gray-100 rounded-[8px] py-[11px] px-3.5 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:ring-[1.5px] focus:ring-[#818CF8] focus:border-[#6366F1] transition-all resize-none shadow-[0_1px_2px_rgba(0,0,0,0.01)] hover:border-gray-200"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-white border border-gray-100 rounded-[8px] py-[11px] px-3.5 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:ring-[1.5px] focus:ring-[#818CF8] focus:border-[#6366F1] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.01)] hover:border-gray-200"
        />
      )}
    </div>
  </div>
);

const CreateDrawer = ({ onClose }) => {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Drawer Header */}
      <div className="px-9 py-8 border-b border-gray-50 flex-shrink-0 relative">
        <button 
          onClick={onClose}
          className="absolute right-7 top-8 text-gray-400 hover:text-gray-700 transition-colors p-1 rounded hover:bg-gray-100"
        >
          <X size={18} />
        </button>
        <h2 className="text-[17px] font-extrabold text-gray-900 tracking-tight mb-[6px] pr-8">
          Create New Knowledge Base
        </h2>
        <p className="text-[12.5px] text-gray-400 pr-8 font-medium">
          Best for quick answers from documents, websites and text files.
        </p>
      </div>

      {/* Drawer Body - Form */}
      <div className="flex-1 overflow-y-auto px-9 py-8 scrollbar-thin">
        <form onSubmit={e => e.preventDefault()}>
          <InputField 
            label="Name (Cannot be edited later)" 
            required 
            placeholder="Name" 
          />
          <InputField 
            label="Description" 
            as="textarea" 
            placeholder="Description" 
          />
          <InputField 
            label="Vector Store" 
            required 
            as="select" 
            options={['Qdrant', 'Pinecone', 'Weaviate', 'Milvus']} 
          />
          <InputField 
            label="LLM Embedding Model" 
            required 
            as="select" 
            options={['text-embedding-ada-002', 'text-embedding-3-small', 'text-embedding-3-large']} 
          />
        </form>
      </div>

      {/* Drawer Footer */}
      <div className="px-9 py-6 flex-shrink-0 flex justify-end">
        <button
          onClick={onClose}
          type="button"
          className="bg-[#4F46E5] hover:bg-[#4338ca] text-white px-[28px] py-[10px] rounded-[8px] text-[13.5px] font-semibold transition-all shadow-[0_2px_6px_rgba(79,70,229,0.3)] hover:shadow-[0_4px_12px_rgba(79,70,229,0.4)] active:scale-[0.98]"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateDrawer;
