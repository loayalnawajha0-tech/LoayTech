/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Applicant } from '../types';
import { bruteForceMax, divideAndConquerMax } from '../algorithms';
import { 
  Users, 
  Award, 
  Briefcase, 
  Cpu, 
  Flame, 
  Zap, 
  Compass, 
  CheckCircle,
  HelpCircle,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';

interface DashboardProps {
  applicants: Applicant[];
  onViewApplicant: (applicant: Applicant) => void;
}

export default function Dashboard({ applicants, onViewApplicant }: DashboardProps) {
  const [selectedAlgo, setSelectedAlgo] = useState<'bruteForce' | 'divideConquer'>('bruteForce');
  const [runStats, setRunStats] = useState<{
    bestApplicant: Applicant | null;
    timeMs: number;
    comparisons: number;
    hasRun: boolean;
  }>({
    bestApplicant: null,
    timeMs: 0,
    comparisons: 0,
    hasRun: false
  });

  // Calculate General Statistics
  const stats = useMemo(() => {
    if (applicants.length === 0) {
      return {
        total: 0,
        avgScore: 0,
        avgExperience: 0,
        topSkills: [] as { name: string; count: number; percentage: number }[]
      };
    }

    const total = applicants.length;
    const sumScore = applicants.reduce((acc, curr) => acc + curr.score, 0);
    const sumExp = applicants.reduce((acc, curr) => acc + curr.experience, 0);
    
    // Skill counts
    const skillCounts: Record<string, number> = {};
    applicants.forEach(app => {
      app.skills.forEach(skill => {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1;
      });
    });

    const sortedSkills = Object.entries(skillCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / total) * 100)
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      total,
      avgScore: Number((sumScore / total).toFixed(1)),
      avgExperience: Number((sumExp / total).toFixed(1)),
      topSkills: sortedSkills
    };
  }, [applicants]);

  // Execute the selected algorithm
  const handleFindBest = () => {
    if (applicants.length === 0) return;

    if (selectedAlgo === 'bruteForce') {
      const result = bruteForceMax(applicants);
      setRunStats({
        bestApplicant: result.applicant,
        timeMs: result.stats.executionTimeMs,
        comparisons: result.stats.comparisonsCount,
        hasRun: true
      });
    } else {
      const result = divideAndConquerMax(applicants);
      setRunStats({
        bestApplicant: result.applicant,
        timeMs: result.stats.executionTimeMs,
        comparisons: result.stats.comparisonsCount,
        hasRun: true
      });
    }
  };

  // Re-run if applicants change and it was already run
  React.useEffect(() => {
    if (runStats.hasRun) {
      handleFindBest();
    }
  }, [applicants, selectedAlgo]);

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-root">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-center space-x-4" id="stat-card-total">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Applicants</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-center space-x-4" id="stat-card-experience">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Avg. Years of Experience</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.avgExperience} yrs</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex items-center space-x-4" id="stat-card-score">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Avg. Evaluation Score</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.avgScore} / 100</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Core Algorithmic Section: Find Best Applicant */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between" id="algo-selection-panel">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-600" />
                Part A & B: Max Applicant Detection
              </h2>
              <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-mono">
                Compare Max Finders
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Find the applicant with the absolute highest evaluation score. Choose between the standard linear Brute Force or the recursive Divide and Conquer approach.
            </p>

            {/* Algorithm Toggles */}
            <div className="grid grid-cols-2 gap-3 bg-gray-50 p-1.5 rounded-xl mb-6">
              <button
                id="toggle-brute-force"
                onClick={() => setSelectedAlgo('bruteForce')}
                className={`py-2.5 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                  selectedAlgo === 'bruteForce'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Flame className="w-4 h-4 text-orange-500" />
                Brute Force (O(N))
              </button>
              <button
                id="toggle-divide-conquer"
                onClick={() => setSelectedAlgo('divideConquer')}
                className={`py-2.5 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                  selectedAlgo === 'divideConquer'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Compass className="w-4 h-4 text-emerald-500" />
                Divide & Conquer (O(N))
              </button>
            </div>

            {/* Execute Button */}
            <button
              id="run-max-finder"
              disabled={applicants.length === 0}
              onClick={handleFindBest}
              className={`w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 text-white shadow-md transition-all duration-200 ${
                applicants.length === 0 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-98 cursor-pointer'
              }`}
            >
              <Zap className="w-4 h-4 fill-current" />
              {runStats.hasRun ? 'Re-run Search Algorithm' : 'Find Best Applicant Now'}
            </button>
          </div>

          {/* Results Display */}
          {runStats.hasRun && runStats.bestApplicant && (
            <div className="mt-6 border-t border-gray-100 pt-6 animate-fade-in" id="algo-run-results">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Execution Results ({selectedAlgo === 'bruteForce' ? 'Brute Force' : 'Divide & Conquer'})
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100/50">
                  <div className="text-xs text-amber-600 font-medium">Execution Time</div>
                  <div className="text-lg font-bold text-amber-900 font-mono mt-0.5">
                    {runStats.timeMs.toFixed(4)} ms
                  </div>
                </div>
                <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/50">
                  <div className="text-xs text-blue-600 font-medium">Comparisons Made</div>
                  <div className="text-lg font-bold text-blue-900 font-mono mt-0.5">
                    {runStats.comparisons}
                  </div>
                </div>
              </div>

              {/* Best Applicant Profile Card */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200/50 flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {runStats.bestApplicant.id}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">Age {runStats.bestApplicant.age}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">{runStats.bestApplicant.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {runStats.bestApplicant.experience} Years of Experience
                  </p>
                  
                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {runStats.bestApplicant.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="text-[10px] bg-white border border-gray-200 text-gray-600 px-1.5 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                    {runStats.bestApplicant.skills.length > 3 && (
                      <span className="text-[10px] bg-white border border-gray-200 text-gray-400 px-1.5 py-0.5 rounded">
                        +{runStats.bestApplicant.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right flex flex-col items-end">
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Evaluation</div>
                  <div className="text-3xl font-extrabold text-indigo-600 flex items-baseline mt-1">
                    {runStats.bestApplicant.score}
                    <span className="text-xs font-normal text-gray-400 ml-0.5">/100</span>
                  </div>
                  <button 
                    onClick={() => onViewApplicant(runStats.bestApplicant!)}
                    className="mt-3 text-xs text-indigo-600 hover:text-indigo-800 font-medium underline flex items-center gap-0.5 cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          )}

          {applicants.length === 0 && (
            <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 mt-6">
              <p className="text-sm text-gray-400">No applicants found. Please add applicants first.</p>
            </div>
          )}
        </div>

        {/* Top Skills & Educational/Concept Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Top Skills chart */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs" id="top-skills-panel">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              In-Demand Skills
            </h3>
            {stats.topSkills.length === 0 ? (
              <p className="text-sm text-gray-400 py-6 text-center">Add applicants with skills to see distribution.</p>
            ) : (
              <div className="space-y-4">
                {stats.topSkills.map((skill, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.count} ({skill.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Educational Explanation Box */}
          <div className="bg-indigo-900 text-indigo-100 p-6 rounded-2xl shadow-xs border border-indigo-950 flex flex-col justify-between" id="dashboard-educational-panel">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                <BrainCircuit className="w-5 h-5 text-indigo-300" />
                {selectedAlgo === 'bruteForce' ? 'Brute Force Explanation' : 'Divide & Conquer Explanation'}
              </h3>
              
              {selectedAlgo === 'bruteForce' ? (
                <div className="space-y-3 text-xs text-indigo-200 leading-relaxed">
                  <p>
                    The <strong className="text-white">Brute Force Maximum Finder</strong> performs a single sequential scan ($O(N)$) of the entire applicant array.
                  </p>
                  <p>
                    <strong className="text-white">How it works:</strong> It initializes `max` to the first element. Then, it compares each subsequent element to `max`. If an applicant has a higher score, `max` is updated.
                  </p>
                  <p className="font-mono bg-indigo-950/40 p-2 rounded text-indigo-300">
                    Comparisons = N - 1
                    <br />
                    Time Complexity = O(N)
                    <br />
                    Space Complexity = O(1)
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-white bg-indigo-800/60 p-2 rounded-lg border border-indigo-700">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    <span>Simple to implement, optimal for unsorted arrays as any max finder must examine every item at least once.</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs text-indigo-200 leading-relaxed">
                  <p>
                    The <strong className="text-white">Divide & Conquer Maximum Finder</strong> is a recursive algorithm that divides the problem into smaller sub-problems.
                  </p>
                  <p>
                    <strong className="text-white">How it works:</strong>
                  </p>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li><span className="text-white">Divide:</span> Splits the list into left and right halves.</li>
                    <li><span className="text-white">Conquer:</span> Recursively finds the maximum of each half.</li>
                    <li><span className="text-white">Combine:</span> Compares the two maximums and returns the greater.</li>
                  </ol>
                  <p className="font-mono bg-indigo-950/40 p-2 rounded text-indigo-300">
                    Recurrence: T(N) = 2T(N/2) + 1
                    <br />
                    Comparisons = N - 1
                    <br />
                    Time Complexity = O(N)
                    <br />
                    Space Complexity = O(log N) due to recursive call stack
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-white bg-indigo-800/60 p-2 rounded-lg border border-indigo-700">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    <span>Uses call stack frame recursion. Although it has the same comparison count, it has higher memory overhead.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
