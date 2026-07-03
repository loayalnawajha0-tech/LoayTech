/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Applicant } from '../types';
import { formatId, SEED_APPLICANTS } from '../dataGenerator';
import { linearSearchByName } from '../algorithms';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  X, 
  Eye, 
  Briefcase, 
  Award, 
  Calendar, 
  FileCode,
  RotateCcw,
  AlertCircle
} from 'lucide-react';

interface ApplicantManagerProps {
  applicants: Applicant[];
  onAddApplicant: (app: Applicant) => boolean; // Returns success state (ID uniqueness)
  onUpdateApplicant: (app: Applicant) => void;
  onDeleteApplicant: (id: string) => void;
  onResetSeedData: () => void;
  selectedApplicant: Applicant | null;
  setSelectedApplicant: (app: Applicant | null) => void;
}

export default function ApplicantManager({
  applicants,
  onAddApplicant,
  onUpdateApplicant,
  onDeleteApplicant,
  onResetSeedData,
  selectedApplicant,
  setSelectedApplicant
}: ApplicantManagerProps) {
  // UI states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchField, setSearchField] = useState<'all' | 'name' | 'id'>('all');
  
  // Form fields
  const [formId, setFormId] = useState('');
  const [formName, setFormName] = useState('');
  const [formAge, setFormAge] = useState<number | ''>('');
  const [formExperience, setFormExperience] = useState<number | ''>('');
  const [formSkills, setFormSkills] = useState('');
  const [formScore, setFormScore] = useState<number | ''>('');
  const [formError, setFormError] = useState('');

  // Handle Edit trigger
  const handleEditClick = (app: Applicant, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormMode('edit');
    setFormId(app.id);
    setFormName(app.name);
    setFormAge(app.age);
    setFormExperience(app.experience);
    setFormSkills(app.skills.join(', '));
    setFormScore(app.score);
    setFormError('');
    setIsFormOpen(true);
  };

  // Handle Add trigger
  const handleAddClick = () => {
    setFormMode('add');
    // Generate a default ID that is unique
    const maxNum = applicants.reduce((acc, app) => {
      const match = app.id.match(/APP-(\d+)/);
      if (match) {
        const num = parseInt(match[1], 10);
        return num > acc ? num : acc;
      }
      return acc;
    }, 0);
    setFormId(formatId(maxNum + 1));
    setFormName('');
    setFormAge('');
    setFormExperience('');
    setFormSkills('');
    setFormScore('');
    setFormError('');
    setIsFormOpen(true);
  };

  // Form Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formId.trim()) return setFormError('Applicant ID is required');
    if (!formName.trim()) return setFormError('Full Name is required');
    if (formAge === '' || Number(formAge) < 18 || Number(formAge) > 100) {
      return setFormError('Age must be between 18 and 100');
    }
    if (formExperience === '' || Number(formExperience) < 0 || Number(formExperience) > Number(formAge) - 15) {
      return setFormError('Experience is invalid for this age');
    }
    if (formScore === '' || Number(formScore) < 0 || Number(formScore) > 100) {
      return setFormError('Evaluation score must be between 0 and 100');
    }

    const skillsArray = formSkills
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const applicantData: Applicant = {
      id: formId.trim(),
      name: formName.trim(),
      age: Number(formAge),
      experience: Number(formExperience),
      skills: skillsArray,
      score: Number(formScore)
    };

    if (formMode === 'add') {
      const success = onAddApplicant(applicantData);
      if (!success) {
        setFormError(`An applicant with ID "${formId}" already exists.`);
        return;
      }
    } else {
      onUpdateApplicant(applicantData);
    }

    setIsFormOpen(false);
  };

  // Filtered applicants using linear search (as requested in specifications)
  const filteredApplicants = useMemo(() => {
    if (!searchQuery.trim()) return applicants;
    const q = searchQuery.toLowerCase();

    return applicants.filter(app => {
      if (searchField === 'id') {
        return app.id.toLowerCase().includes(q);
      } else if (searchField === 'name') {
        return app.name.toLowerCase().includes(q);
      } else {
        return (
          app.id.toLowerCase().includes(q) ||
          app.name.toLowerCase().includes(q) ||
          app.skills.some(s => s.toLowerCase().includes(q))
        );
      }
    });
  }, [applicants, searchQuery, searchField]);

  return (
    <div className="space-y-6 animate-fade-in" id="applicant-manager-root">
      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs" id="manager-search-bar">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          {/* Query input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              id="search-input"
              type="text"
              placeholder="Search applicants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
            />
            {searchQuery && (
              <button 
                id="clear-search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Search field filter dropdown */}
          <select
            id="search-field-select"
            value={searchField}
            onChange={(e) => setSearchField(e.target.value as any)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white cursor-pointer"
          >
            <option value="all">Search All Fields</option>
            <option value="id">Search by ID</option>
            <option value="name">Search by Name</option>
          </select>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button
            id="reset-to-seed"
            onClick={onResetSeedData}
            title="Reset to initial 10 seed students"
            className="px-4 py-2 text-sm font-medium border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer transition-colors duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset Seed</span>
          </button>
          
          <button
            id="add-applicant-btn"
            onClick={handleAddClick}
            className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Add Applicant</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Table/List Panel */}
        <div className={`lg:col-span-8 bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden`} id="applicants-list-panel">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <h3 className="font-bold text-gray-900 text-base">Applicants Directory</h3>
            <span className="text-xs bg-gray-200 text-gray-700 px-2.5 py-1 rounded-full font-semibold">
              Showing {filteredApplicants.length} of {applicants.length}
            </span>
          </div>

          {filteredApplicants.length === 0 ? (
            <div className="p-12 text-center" id="no-applicants-alert">
              <p className="text-gray-400 text-sm">No applicants match your criteria.</p>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-sm text-indigo-600 font-medium underline cursor-pointer"
                >
                  Clear search query
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50/30">
                    <th className="px-6 py-3.5">ID</th>
                    <th className="px-6 py-3.5">Name</th>
                    <th className="px-6 py-3.5 hidden md:table-cell">Experience</th>
                    <th className="px-6 py-3.5 text-center">Score</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredApplicants.map((app) => (
                    <tr 
                      key={app.id}
                      onClick={() => setSelectedApplicant(app)}
                      className={`group hover:bg-indigo-50/25 transition-colors duration-150 cursor-pointer ${
                        selectedApplicant?.id === app.id ? 'bg-indigo-50/50' : ''
                      }`}
                      id={`applicant-row-${app.id}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-xs font-bold font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded group-hover:bg-indigo-100/50">
                          {app.id}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-gray-900 text-sm">{app.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5 md:hidden">
                          Age {app.age} · {app.experience} yrs exp
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                        {app.experience} year{app.experience !== 1 ? 's' : ''}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`text-sm font-bold font-mono px-2 py-1 rounded-md ${
                          app.score >= 90 ? 'text-emerald-700 bg-emerald-50' :
                          app.score >= 75 ? 'text-blue-700 bg-blue-50' :
                          'text-amber-700 bg-amber-50'
                        }`}>
                          {app.score}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            id={`view-btn-${app.id}`}
                            onClick={() => setSelectedApplicant(app)}
                            title="View applicant details"
                            className="p-1 text-gray-400 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            id={`edit-btn-${app.id}`}
                            onClick={(e) => handleEditClick(app, e)}
                            title="Edit details"
                            className="p-1 text-gray-400 hover:text-amber-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            id={`delete-btn-${app.id}`}
                            onClick={() => onDeleteApplicant(app.id)}
                            title="Delete applicant"
                            className="p-1 text-gray-400 hover:text-rose-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Applicant Details Panel */}
        <div className="lg:col-span-4" id="details-or-form-panel">
          {isFormOpen ? (
            /* Add/Edit Form Card */
            <div className="bg-white border border-gray-100 rounded-2xl shadow-xs p-6 space-y-4 animate-fade-in" id="applicant-form-card">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">
                  {formMode === 'add' ? 'Add Applicant' : 'Edit Applicant'}
                </h3>
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-xs flex items-start gap-2" id="form-error-banner">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* ID - editable only on ADD and must be checked for unique */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Applicant ID</label>
                  <input
                    id="form-id-input"
                    type="text"
                    value={formId}
                    onChange={(e) => setFormId(e.target.value.toUpperCase())}
                    disabled={formMode === 'edit'}
                    placeholder="E.g., APP-00001"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500 disabled:bg-gray-50 disabled:text-gray-400 font-mono"
                  />
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                  <input
                    id="form-name-input"
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Age */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Age</label>
                    <input
                      id="form-age-input"
                      type="number"
                      value={formAge}
                      onChange={(e) => setFormAge(e.target.value !== '' ? Number(e.target.value) : '')}
                      placeholder="e.g. 25"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500"
                    />
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Experience (Yrs)</label>
                    <input
                      id="form-experience-input"
                      type="number"
                      value={formExperience}
                      onChange={(e) => setFormExperience(e.target.value !== '' ? Number(e.target.value) : '')}
                      placeholder="e.g. 3"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500"
                    />
                  </div>
                </div>

                {/* Score */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Evaluation Score</label>
                  <input
                    id="form-score-input"
                    type="number"
                    value={formScore}
                    onChange={(e) => setFormScore(e.target.value !== '' ? Number(e.target.value) : '')}
                    placeholder="0 - 100"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500 font-mono"
                  />
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Skills (Comma-separated)</label>
                  <input
                    id="form-skills-input"
                    type="text"
                    value={formSkills}
                    onChange={(e) => setFormSkills(e.target.value)}
                    placeholder="React, Node.js, SQL"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    id="form-cancel-btn"
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    id="form-submit-btn"
                    type="submit"
                    className="flex-1 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 cursor-pointer shadow-xs"
                  >
                    {formMode === 'add' ? 'Create' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          ) : selectedApplicant ? (
            /* Selected Applicant Detail Card */
            <div className="bg-white border border-gray-100 rounded-2xl shadow-xs p-6 space-y-6 animate-fade-in" id="applicant-details-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">
                  {selectedApplicant.id}
                </span>
                <button 
                  onClick={() => setSelectedApplicant(null)}
                  className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Title & Name */}
              <div className="text-center space-y-1">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                  {selectedApplicant.name.charAt(0)}
                </div>
                <h4 className="font-extrabold text-gray-900 text-lg pt-2">{selectedApplicant.name}</h4>
                <p className="text-xs text-gray-500">Applicant Account File</p>
              </div>

              {/* Grid properties */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                <div className="flex items-center gap-2.5 text-xs">
                  <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <div className="text-gray-400 font-semibold">Age</div>
                    <div className="text-gray-800 font-bold mt-0.5">{selectedApplicant.age} Years</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs">
                  <Briefcase className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <div className="text-gray-400 font-semibold">Experience</div>
                    <div className="text-gray-800 font-bold mt-0.5">{selectedApplicant.experience} Years</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs">
                  <Award className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <div className="text-gray-400 font-semibold">Evaluation Score</div>
                    <div className="text-indigo-600 font-extrabold mt-0.5">{selectedApplicant.score} / 100</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs">
                  <FileCode className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <div className="text-gray-400 font-semibold">Total Skills</div>
                    <div className="text-gray-800 font-bold mt-0.5">{selectedApplicant.skills.length} listed</div>
                  </div>
                </div>
              </div>

              {/* Skills block */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Verified Skills</h5>
                <div className="flex flex-wrap gap-1.5">
                  {selectedApplicant.skills.length === 0 ? (
                    <span className="text-xs text-gray-400 italic">No skills specified</span>
                  ) : (
                    selectedApplicant.skills.map((skill, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md font-medium">
                        {skill}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Row buttons */}
              <div className="flex gap-3 border-t border-gray-100 pt-5">
                <button
                  id="detail-edit-btn"
                  onClick={(e) => handleEditClick(selectedApplicant, e)}
                  className="flex-1 py-2 bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit File
                </button>
                <button
                  id="detail-delete-btn"
                  onClick={() => {
                    onDeleteApplicant(selectedApplicant.id);
                    setSelectedApplicant(null);
                  }}
                  className="flex-1 py-2 bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete File
                </button>
              </div>
            </div>
          ) : (
            /* Prompt selection */
            <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-400 text-sm space-y-2" id="select-prompt-placeholder">
              <Eye className="w-8 h-8 mx-auto text-gray-300" />
              <div>
                <p className="font-semibold text-gray-500 text-sm">No applicant selected</p>
                <p className="text-xs text-gray-400 mt-1 max-w-[200px] mx-auto">Select any row in the directory to inspect their full profile, update parameters, or delete.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
