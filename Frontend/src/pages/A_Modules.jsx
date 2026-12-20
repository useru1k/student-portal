import React, { useState } from 'react';
import { FilePlus2, Edit3Icon, Trash2Icon, FolderPlus, Layers, X } from 'lucide-react';
import { Link } from 'react-router-dom';

// Generic Modal Component
const Modal = ({ isOpen, onClose, onConfirm, placeholder, title, initialValue }) => {
  const [inputValue, setInputValue] = useState(initialValue || '');

  const handleConfirm = () => {
    if (inputValue) {
      onConfirm(inputValue);
      setInputValue('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X size={16} />
          </button>
        </div>
        <input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500"
        />
        <div className="flex justify-end gap-2.5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/5 text-slate-300 border border-white/10 rounded-xl text-xs font-semibold hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-5 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

// Test Component
const Test = ({ testName, onDelete, onEdit }) => (
  <li className="group flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 transition-colors">
    <Link
      to={`/adashboard/amodules/atest`}
      className="text-amber-400 hover:text-amber-300 text-xs font-semibold transition-colors no-underline"
    >
      📄 {testName}
    </Link>
    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
      <button
        onClick={onEdit}
        className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 hover:bg-sky-500/15 hover:border-sky-500/30 transition-all"
      >
        <Edit3Icon size={11} />
      </button>
      <button
        onClick={onDelete}
        className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 hover:bg-rose-500/15 hover:border-rose-500/30 transition-all"
      >
        <Trash2Icon size={11} />
      </button>
    </div>
  </li>
);

// Section Component
const Section = ({ section, onEdit, onDelete, onAddTest, onDeleteTest, onAddSection, onEditTest }) => {
  const [isAddTestModalOpen, setIsAddTestModalOpen] = useState(false);
  const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false);
  const [isEditTestModalOpen, setIsEditTestModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState('');

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-5 mb-4 hover:border-white/15 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500/20 to-rose-500/20 border border-amber-500/20 flex items-center justify-center">
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <h3 className="text-base font-bold text-white">{section.name}</h3>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-slate-400 border border-white/5">
            {section.tests.length} tests
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            title="Add Test"
            onClick={() => setIsAddTestModalOpen(true)}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/30 transition-all"
          >
            <FilePlus2 size={13} />
          </button>
          <button
            title="Edit Section"
            onClick={() => onEdit(section.id)}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 hover:bg-sky-500/15 hover:border-sky-500/30 transition-all"
          >
            <Edit3Icon size={13} />
          </button>
          <button
            title="Delete Section"
            onClick={() => onDelete(section.id)}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 hover:bg-rose-500/15 hover:border-rose-500/30 transition-all"
          >
            <Trash2Icon size={13} />
          </button>
          <button
            title="Add Section After"
            onClick={() => setIsAddSectionModalOpen(true)}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500/15 hover:border-amber-500/30 transition-all"
          >
            <FolderPlus size={13} />
          </button>
        </div>
      </div>

      {/* Test List */}
      <ul className="space-y-0.5">
        {section.tests.map((test, index) => (
          <Test
            key={index}
            testName={test}
            onDelete={() => onDeleteTest(section.id, test)}
            onEdit={() => {
              setSelectedTest(test);
              setIsEditTestModalOpen(true);
            }}
          />
        ))}
      </ul>
      
      {/* Add Test Modal */}
      <Modal
        isOpen={isAddTestModalOpen}
        onClose={() => setIsAddTestModalOpen(false)}
        onConfirm={(testName) => onAddTest(section.id, testName)}
        placeholder="Enter test name"
        title="Add Test"
      />

      {/* Edit Test Modal */}
      <Modal
        isOpen={isEditTestModalOpen}
        onClose={() => setIsEditTestModalOpen(false)}
        onConfirm={(newTestName) => {
          onEditTest(section.id, selectedTest, newTestName);
          setSelectedTest('');
        }}
        placeholder="Edit test name"
        title="Edit Test"
        initialValue={selectedTest}
      />

      {/* Add Section Modal */}
      <Modal
        isOpen={isAddSectionModalOpen}
        onClose={() => setIsAddSectionModalOpen(false)}
        onConfirm={(sectionName) => onAddSection(section.id, sectionName)}
        placeholder="Enter section name"
        title="Add Section"
      />
    </div>
  );
};

// Main Component
const A_Modules = () => {
  const [sections, setSections] = useState([
    { id: 1, name: 'L1', tests: ['Module 1', 'Module 2', 'Module 3'] },
    { id: 2, name: 'L2', tests: ['Module 1', 'Module 2', 'Module 3', 'Module 4'] },
    { id: 3, name: 'L3', tests: ['Assessment'] },
  ]);
  const [isEditSectionModalOpen, setIsEditSectionModalOpen] = useState(false);
  const [sectionToEdit, setSectionToEdit] = useState(null);

  const handleAddSection = (currentSectionId, sectionName) => {
    const newSection = { id: Date.now(), name: sectionName, tests: [] };
    const updatedSections = sections.flatMap((section) => 
      section.id === currentSectionId ? [section, newSection] : [section]
    );
    setSections(updatedSections);
  };

  const handleEditSection = (id) => {
    const section = sections.find((section) => section.id === id);
    if (section) {
      setSectionToEdit(section);
      setIsEditSectionModalOpen(true);
    }
  };

  const handleUpdateSection = (name) => {
    setSections(sections.map((sec) =>
      sec.id === sectionToEdit.id ? { ...sec, name } : sec
    ));
    setIsEditSectionModalOpen(false);
    setSectionToEdit(null);
  };

  const handleDeleteSection = (id) => {
    setSections(sections.filter((sec) => sec.id !== id));
  };

  const handleAddTest = (sectionId, testName) => {
    setSections(sections.map((sec) =>
      sec.id === sectionId ? { ...sec, tests: [...sec.tests, testName] } : sec
    ));
  };

  const handleDeleteTest = (sectionId, testName) => {
    setSections(sections.map((sec) =>
      sec.id === sectionId ? { ...sec, tests: sec.tests.filter((test) => test !== testName) } : sec
    ));
  };

  const handleEditTest = (sectionId, oldTestName, newTestName) => {
    setSections(sections.map((sec) =>
      sec.id === sectionId 
        ? { 
            ...sec, 
            tests: sec.tests.map((test) => test === oldTestName ? newTestName : test) 
          } 
        : sec
    ));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-amber-400" />
            Test Management
          </h2>
          <p className="text-xs text-slate-400">Organize sections, modules, and assessments</p>
        </div>
      </div>

      <div className="max-h-[65vh] overflow-y-auto custom-scroll pr-1 space-y-0">
        {sections.map((section) => (
          <Section
            key={section.id}
            section={section}
            onEdit={handleEditSection}
            onDelete={handleDeleteSection}
            onAddTest={handleAddTest}
            onDeleteTest={handleDeleteTest}
            onAddSection={handleAddSection}
            onEditTest={handleEditTest} 
          />
        ))}
      </div>

      {/* Edit Section Modal */}
      <Modal
        isOpen={isEditSectionModalOpen}
        onClose={() => setIsEditSectionModalOpen(false)}
        onConfirm={handleUpdateSection}
        placeholder="Edit section name"
        title="Edit Section"
        initialValue={sectionToEdit ? sectionToEdit.name : ''}
      />
    </div>
  );
};

export default A_Modules;
