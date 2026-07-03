/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Applicant } from './types';
import { SEED_APPLICANTS } from './dataGenerator';
import Dashboard from './components/Dashboard';
import ApplicantManager from './components/ApplicantManager';
import AlgorithmLab from './components/AlgorithmLab';
import ComplexityReport from './components/ComplexityReport';
import { 
  Users, 
  Cpu, 
  Layers, 
  LayoutDashboard,
  BrainCircuit,
  GraduationCap
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'manager' | 'lab' | 'report'>('dashboard');
  const [applicants, setApplicants] = useState<Applicant[]>(SEED_APPLICANTS);
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  // Add applicant handler
  const handleAddApplicant = (newApp: Applicant): boolean => {
    // Check for ID uniqueness
    if (applicants.some(app => app.id.toUpperCase() === newApp.id.toUpperCase())) {
      return false; // Duplicate ID
    }
    setApplicants([newApp, ...applicants]);
    return true;
  };

  // Update applicant handler
  const handleUpdateApplicant = (updatedApp: Applicant) => {
    setApplicants(applicants.map(app => app.id === updatedApp.id ? updatedApp : app));
    if (selectedApplicant?.id === updatedApp.id) {
      setSelectedApplicant(updatedApp);
    }
  };

  // Delete applicant handler
  const handleDeleteApplicant = (id: string) => {
    setApplicants(applicants.filter(app => app.id !== id));
    if (selectedApplicant?.id === id) {
      setSelectedApplicant(null);
    }
  };

  // Reset to initial seed data
  const handleResetSeedData = () => {
    if (window.confirm("Are you sure you want to reset the database to the 10 initial seed applicants?")) {
      setApplicants(SEED_APPLICANTS);
      setSelectedApplicant(null);
    }
  };

  // Helper to trigger view of an applicant from other tabs
  const handleViewApplicant = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
    setActiveTab('manager');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 flex flex-col font-sans" id="app-root">
      {/* Top Banner and Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-xs" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-gray-900 sm:text-lg">
                Recruitment Algorithm Lab
              </h1>
              <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">
                Smart Management System
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-2 bg-slate-100 p-1 rounded-xl" id="desktop-nav">
            <button
              id="btn-nav-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Dashboard
            </button>
            <button
              id="btn-nav-manager"
              onClick={() => setActiveTab('manager')}
              className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'manager'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Applicant Directory
            </button>
            <button
              id="btn-nav-lab"
              onClick={() => setActiveTab('lab')}
              className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'lab'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              Algorithm Lab
            </button>
            <button
              id="btn-nav-report"
              onClick={() => setActiveTab('report')}
              className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'report'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Complexity Report
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-gray-400 font-bold block uppercase">Faculty of IT</span>
              <span className="text-xs font-bold text-gray-700">Al-Aqsa University</span>
            </div>
            <div className="w-8 h-8 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard 
            applicants={applicants} 
            onViewApplicant={handleViewApplicant}
          />
        )}

        {activeTab === 'manager' && (
          <ApplicantManager
            applicants={applicants}
            onAddApplicant={handleAddApplicant}
            onUpdateApplicant={handleUpdateApplicant}
            onDeleteApplicant={handleDeleteApplicant}
            onResetSeedData={handleResetSeedData}
            selectedApplicant={selectedApplicant}
            setSelectedApplicant={setSelectedApplicant}
          />
        )}

        {activeTab === 'lab' && (
          <AlgorithmLab 
            applicants={applicants} 
            setApplicants={setApplicants} 
          />
        )}

        {activeTab === 'report' && (
          <ComplexityReport />
        )}
      </main>

      {/* Mobile Sticky Tab bar */}
      <footer className="bg-white border-t border-gray-100 md:hidden sticky bottom-0 z-40" id="mobile-nav">
        <div className="grid grid-cols-4 h-16">
          <button
            id="mobile-nav-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center space-y-1 cursor-pointer transition-colors ${
              activeTab === 'dashboard' ? 'text-indigo-600' : 'text-gray-400'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[9px] font-bold">Dashboard</span>
          </button>

          <button
            id="mobile-nav-manager"
            onClick={() => setActiveTab('manager')}
            className={`flex flex-col items-center justify-center space-y-1 cursor-pointer transition-colors ${
              activeTab === 'manager' ? 'text-indigo-600' : 'text-gray-400'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[9px] font-bold">Directory</span>
          </button>

          <button
            id="mobile-nav-lab"
            onClick={() => setActiveTab('lab')}
            className={`flex flex-col items-center justify-center space-y-1 cursor-pointer transition-colors ${
              activeTab === 'lab' ? 'text-indigo-600' : 'text-gray-400'
            }`}
          >
            <Cpu className="w-5 h-5" />
            <span className="text-[9px] font-bold">Algo Lab</span>
          </button>

          <button
            id="mobile-nav-report"
            onClick={() => setActiveTab('report')}
            className={`flex flex-col items-center justify-center space-y-1 cursor-pointer transition-colors ${
              activeTab === 'report' ? 'text-indigo-600' : 'text-gray-400'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span className="text-[9px] font-bold">Report</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
