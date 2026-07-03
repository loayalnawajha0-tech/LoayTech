/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Applicant, BenchmarkRun } from '../types';
import { generateDataset } from '../dataGenerator';
import { 
  quickSort, 
  mergeSort, 
  binarySearch, 
  linearSearchById, 
  bruteForceMax, 
  divideAndConquerMax 
} from '../algorithms';
import { 
  Play, 
  Cpu, 
  Sliders, 
  Search, 
  Check, 
  X, 
  FileCheck2, 
  ArrowRightLeft, 
  Activity, 
  Info,
  Layers,
  ChevronRight
} from 'lucide-react';

interface AlgorithmLabProps {
  applicants: Applicant[];
  setApplicants: (apps: Applicant[]) => void;
}

export default function AlgorithmLab({ applicants, setApplicants }: AlgorithmLabProps) {
  // Sort States
  const [sortAlgo, setSortAlgo] = useState<'quick' | 'merge'>('quick');
  const [sortStats, setSortStats] = useState<{
    timeMs: number;
    comparisons: number;
    hasRun: boolean;
  }>({ timeMs: 0, comparisons: 0, hasRun: false });

  // Binary Search States
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<{
    applicant: Applicant | null;
    comparisons: number;
    timeMs: number;
    hasRun: boolean;
    listWasSorted: boolean;
  }>({ applicant: null, comparisons: 0, timeMs: 0, hasRun: false, listWasSorted: false });

  // Benchmark States
  const [benchmarkLoading, setBenchmarkLoading] = useState(false);
  const [benchmarkResults, setBenchmarkResults] = useState<BenchmarkRun[]>([]);
  const [activeBenchmarkTab, setActiveBenchmarkTab] = useState<'search' | 'sorting' | 'maxFinder'>('search');

  // Verify if current applicants array is sorted by ID (ascending)
  const isCurrentlySorted = React.useMemo(() => {
    if (applicants.length <= 1) return true;
    for (let i = 1; i < applicants.length; i++) {
      if (applicants[i].id < applicants[i - 1].id) {
        return false;
      }
    }
    return true;
  }, [applicants]);

  // Handle Sort trigger
  const handleSort = () => {
    if (applicants.length === 0) return;
    const res = sortAlgo === 'quick' ? quickSort(applicants) : mergeSort(applicants);
    setApplicants(res.sortedList);
    setSortStats({
      timeMs: res.stats.executionTimeMs,
      comparisons: res.stats.comparisonsCount,
      hasRun: true
    });
  };

  // Handle Binary Search trigger
  const handleBinarySearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    // Run actual binary search
    const wasSorted = isCurrentlySorted;
    const res = binarySearch(applicants, searchId.trim().toUpperCase());

    setSearchResult({
      applicant: res.applicant,
      comparisons: res.stats.comparisonsCount,
      timeMs: res.stats.executionTimeMs,
      hasRun: true,
      listWasSorted: wasSorted
    });
  };

  // Run full algorithm benchmarking suite
  const runBenchmarks = () => {
    setBenchmarkLoading(true);
    
    // We run this in a setTimeout so the UI thread doesn't freeze and can display loading spinner.
    setTimeout(() => {
      const sizes = [1000, 5000, 10000];
      const results: BenchmarkRun[] = [];

      sizes.forEach(size => {
        // 1. Generate fresh unsorted dataset of this size
        const dataset = generateDataset(size);

        // 2. Measure Sort Algorithms (Quick Sort vs Merge Sort)
        const qSortRes = quickSort(dataset);
        const mSortRes = mergeSort(dataset);

        // We use the sorted dataset for Binary Search benchmarks
        const sortedDataset = qSortRes.sortedList;

        // 3. Search Operations (Accumulated over 500 search operations to get highly measurable timing!)
        const numSearches = 500;
        const searchKeys: string[] = [];
        for (let i = 0; i < numSearches; i++) {
          const randApp = dataset[Math.floor(Math.random() * dataset.length)];
          searchKeys.push(randApp.id);
        }

        // Linear Search Time Measurement
        const linearStart = performance.now();
        let linearComparisonsSum = 0;
        for (let i = 0; i < numSearches; i++) {
          const r = linearSearchById(dataset, searchKeys[i]);
          linearComparisonsSum += r.stats.comparisonsCount;
        }
        const linearEnd = performance.now();

        // Binary Search Time Measurement
        const binaryStart = performance.now();
        let binaryComparisonsSum = 0;
        for (let i = 0; i < numSearches; i++) {
          const r = binarySearch(sortedDataset, searchKeys[i]);
          binaryComparisonsSum += r.stats.comparisonsCount;
        }
        const binaryEnd = performance.now();

        // 4. Maximum Detection (Accumulated over 10 times to capture non-zero performance)
        const numMaxLoops = 10;
        
        const bruteStart = performance.now();
        let bruteComparisonsSum = 0;
        for (let i = 0; i < numMaxLoops; i++) {
          const r = bruteForceMax(dataset);
          bruteComparisonsSum += r.stats.comparisonsCount;
        }
        const bruteEnd = performance.now();

        const dcStart = performance.now();
        let dcComparisonsSum = 0;
        for (let i = 0; i < numMaxLoops; i++) {
          const r = divideAndConquerMax(dataset);
          dcComparisonsSum += r.stats.comparisonsCount;
        }
        const dcEnd = performance.now();

        results.push({
          datasetSize: size,
          linearSearch: {
            executionTimeMs: (linearEnd - linearStart) / numSearches, // average per search
            comparisonsCount: Math.round(linearComparisonsSum / numSearches)
          },
          binarySearch: {
            executionTimeMs: (binaryEnd - binaryStart) / numSearches, // average per search
            comparisonsCount: Math.round(binaryComparisonsSum / numSearches)
          },
          bruteForceMax: {
            executionTimeMs: (bruteEnd - bruteStart) / numMaxLoops,
            comparisonsCount: Math.round(bruteComparisonsSum / numMaxLoops)
          },
          divideConquerMax: {
            executionTimeMs: (dcEnd - dcStart) / numMaxLoops,
            comparisonsCount: Math.round(dcComparisonsSum / numMaxLoops)
          },
          quickSort: {
            executionTimeMs: qSortRes.stats.executionTimeMs,
            comparisonsCount: qSortRes.stats.comparisonsCount
          },
          mergeSort: {
            executionTimeMs: mSortRes.stats.executionTimeMs,
            comparisonsCount: mSortRes.stats.comparisonsCount
          }
        });
      });

      setBenchmarkResults(results);
      setBenchmarkLoading(false);
    }, 50);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="algorithm-lab-root">
      {/* SECTION 1: TRANSFORM & CONQUER (SORTING & BINARY SEARCH) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sorting Playground Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between" id="sorting-lab-card">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900 mb-2 flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-indigo-600" />
              Sorting Phase (Transform & Conquer)
            </h3>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              Before running a binary search, the dataset MUST be sorted. Use this phase to sort the current directory of applicants by ID in ascending order.
            </p>

            {/* Sorting Algorithm Choice */}
            <div className="grid grid-cols-2 gap-3 bg-gray-50 p-1.5 rounded-xl mb-6">
              <button
                id="select-quick-sort"
                onClick={() => setSortAlgo('quick')}
                className={`py-2.5 text-xs font-semibold rounded-lg transition-all ${
                  sortAlgo === 'quick'
                    ? 'bg-white text-indigo-600 shadow-sm border border-gray-200/50'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Quick Sort (Pivot-based)
              </button>
              <button
                id="select-merge-sort"
                onClick={() => setSortAlgo('merge')}
                className={`py-2.5 text-xs font-semibold rounded-lg transition-all ${
                  sortAlgo === 'merge'
                    ? 'bg-white text-indigo-600 shadow-sm border border-gray-200/50'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Merge Sort (Divide-based)
              </button>
            </div>

            {/* Sorted Status Banner */}
            <div className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 mb-6 border ${
              isCurrentlySorted 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                : 'bg-amber-50 border-amber-100 text-amber-800'
            }`}>
              {isCurrentlySorted ? (
                <>
                  <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                  <div>
                    <span className="font-bold">Database is Sorted!</span> You can safely run binary searches by ID on this directory.
                  </div>
                </>
              ) : (
                <>
                  <X className="w-4 h-4 shrink-0 text-amber-600" />
                  <div>
                    <span className="font-bold">Database is Unsorted!</span> Sorting is required. Running binary search now may yield wrong results.
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <button
              id="run-sorting-btn"
              disabled={applicants.length === 0}
              onClick={handleSort}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 text-white transition-all shadow-md ${
                applicants.length === 0 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer active:scale-98'
              }`}
            >
              <Sliders className="w-4 h-4" />
              Run {sortAlgo === 'quick' ? 'Quick' : 'Merge'} Sort
            </button>

            {sortStats.hasRun && (
              <div className="grid grid-cols-2 gap-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 animate-fade-in" id="sorting-stats-panel">
                <div>
                  <div className="text-[10px] uppercase font-bold text-gray-400">Time Taken</div>
                  <div className="text-sm font-extrabold text-gray-900 font-mono mt-0.5">{sortStats.timeMs.toFixed(4)} ms</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-gray-400">Total Comparisons</div>
                  <div className="text-sm font-extrabold text-gray-900 font-mono mt-0.5">{sortStats.comparisons}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Binary Search Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between" id="binary-search-lab-card">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900 mb-2 flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-600" />
              Searching Phase (Binary Search)
            </h3>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              Find an applicant by entering their ID (e.g., <code className="font-mono bg-gray-100 px-1 rounded text-indigo-600">APP-00042</code>). Binary Search uses logarithmic split cuts.
            </p>

            <form onSubmit={handleBinarySearchSubmit} className="space-y-4 mb-6">
              <div className="flex gap-2.5">
                <input
                  id="binary-search-id-input"
                  type="text"
                  placeholder="Applicant ID (e.g., APP-00042)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-hidden focus:border-indigo-500 font-mono text-center uppercase"
                />
                <button
                  id="binary-search-submit-btn"
                  type="submit"
                  disabled={!searchId.trim()}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl text-white flex items-center gap-1.5 transition-all shadow-sm ${
                    !searchId.trim() ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
                  }`}
                >
                  Search
                </button>
              </div>
            </form>

            {/* Binary Search Explanation Alert */}
            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-xs text-blue-800 space-y-1.5 mb-4">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                Why is Sorting Required?
              </div>
              <p className="leading-relaxed">
                Binary Search works on the <strong>Divide & Conquer principle</strong>. It compares the target ID with the middle element. If they do not match, the search is halved. This halving mechanism assumes the array is sorted sequentially! If unsorted, the target could be missed entirely as we eliminate incorrect halves.
              </p>
            </div>
          </div>

          {/* Search Result */}
          {searchResult.hasRun && (
            <div className="border-t border-gray-100 pt-5 space-y-3.5 animate-fade-in" id="binary-search-results">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-400 uppercase tracking-wider">Search Performance</span>
                {!searchResult.listWasSorted && (
                  <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold uppercase animate-pulse">
                    Warning: List Unsorted
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-center">
                  <div className="text-[10px] text-gray-400 font-bold">Time Taken</div>
                  <div className="text-xs font-extrabold font-mono text-gray-800 mt-0.5">{searchResult.timeMs.toFixed(4)} ms</div>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-center">
                  <div className="text-[10px] text-gray-400 font-bold">Comparisons Made</div>
                  <div className="text-xs font-extrabold font-mono text-gray-800 mt-0.5">{searchResult.comparisons}</div>
                </div>
              </div>

              {searchResult.applicant ? (
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-emerald-800">{searchResult.applicant.name}</div>
                    <div className="text-[10px] text-emerald-600 font-mono mt-0.5">{searchResult.applicant.id} · Score {searchResult.applicant.score}</div>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-bold">
                    Found
                  </span>
                </div>
              ) : (
                <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 text-center text-xs text-rose-700 font-bold">
                  Applicant ID not found in database.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* SECTION 2: HIGH-VOLUME PERFORMANCE BENCHMARKS (1K, 5K, 10K DATASETS) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs" id="benchmark-section">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-600" />
              Section 6: Large Dataset Benchmark Simulator
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Simulate and graph actual sorting and search executions on synthetic databases of size 1,000, 5,000, and 10,000 applicants.
            </p>
          </div>

          <button
            id="run-benchmark-btn"
            disabled={benchmarkLoading}
            onClick={runBenchmarks}
            className={`px-5 py-3 rounded-xl text-xs font-bold text-white shadow-md flex items-center gap-1.5 transition-all ${
              benchmarkLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-97 cursor-pointer'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {benchmarkLoading ? 'Simulating Benchmarks...' : 'Run Simulation Benchmarks'}
          </button>
        </div>

        {benchmarkLoading && (
          <div className="py-24 text-center space-y-4" id="benchmark-loader">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm text-gray-500 font-semibold">Generating datasets and processing algorithmic iterations...</p>
          </div>
        )}

        {!benchmarkLoading && benchmarkResults.length > 0 && (
          <div className="space-y-6" id="benchmark-results-view">
            {/* Tab selection for charts */}
            <div className="flex border-b border-gray-100">
              <button
                id="tab-search"
                onClick={() => setActiveBenchmarkTab('search')}
                className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeBenchmarkTab === 'search'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Search (Linear vs Binary)
              </button>
              <button
                id="tab-sorting"
                onClick={() => setActiveBenchmarkTab('sorting')}
                className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeBenchmarkTab === 'sorting'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Sorting (Quick vs Merge)
              </button>
              <button
                id="tab-max-finder"
                onClick={() => setActiveBenchmarkTab('maxFinder')}
                className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeBenchmarkTab === 'maxFinder'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Max Finder (Brute vs Divide & Conquer)
              </button>
            </div>

            {/* Render Custom High-Fidelity SVG Charts to guarantee React 19 compatibility and custom styling */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center" id="benchmark-charts-and-table">
              {/* Chart Space */}
              <div className="xl:col-span-7 bg-gray-50/50 p-6 rounded-2xl border border-gray-200/40">
                <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-4 text-center">
                  {activeBenchmarkTab === 'search' && 'Comparisons Average: Linear vs Binary Search'}
                  {activeBenchmarkTab === 'sorting' && 'Sorting Execution Speeds: Quick vs Merge Sort (ms)'}
                  {activeBenchmarkTab === 'maxFinder' && 'Max Search Comparisons count: Brute vs D&C'}
                </h4>

                {/* SVG Chart */}
                <div className="relative w-full h-64 flex flex-col justify-end">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-gray-300 font-mono pr-2">
                    <div className="border-b border-gray-200/50 w-full pb-0.5 text-right">Top</div>
                    <div className="border-b border-gray-200/50 w-full pb-0.5 text-right">Mid</div>
                    <div className="w-full pb-0.5 text-right">0</div>
                  </div>

                  {/* Bars container */}
                  <div className="relative z-10 w-full h-48 flex justify-around items-end px-8">
                    {benchmarkResults.map((run, runIdx) => {
                      let valA = 0;
                      let valB = 0;
                      let labelA = "";
                      let labelB = "";
                      let colorA = "bg-rose-500";
                      let colorB = "bg-emerald-500";
                      let maxValForScale = 1;

                      if (activeBenchmarkTab === 'search') {
                        valA = run.linearSearch.comparisonsCount;
                        valB = run.binarySearch.comparisonsCount;
                        labelA = `Linear: ${valA}`;
                        labelB = `Binary: ${valB}`;
                        maxValForScale = Math.max(...benchmarkResults.map(r => r.linearSearch.comparisonsCount));
                      } else if (activeBenchmarkTab === 'sorting') {
                        valA = run.quickSort.executionTimeMs;
                        valB = run.mergeSort.executionTimeMs;
                        labelA = `Quick: ${valA.toFixed(2)}ms`;
                        labelB = `Merge: ${valB.toFixed(2)}ms`;
                        colorA = "bg-indigo-600";
                        colorB = "bg-violet-400";
                        maxValForScale = Math.max(...benchmarkResults.map(r => Math.max(r.quickSort.executionTimeMs, r.mergeSort.executionTimeMs)));
                      } else {
                        valA = run.bruteForceMax.comparisonsCount;
                        valB = run.divideConquerMax.comparisonsCount;
                        labelA = `Brute: ${valA}`;
                        labelB = `D&C: ${valB}`;
                        colorA = "bg-amber-500";
                        colorB = "bg-teal-500";
                        maxValForScale = Math.max(...benchmarkResults.map(r => r.bruteForceMax.comparisonsCount));
                      }

                      // Avoid divide by 0
                      maxValForScale = maxValForScale || 1;
                      const heightAPct = Math.min(100, Math.max(4, (valA / maxValForScale) * 100));
                      const heightBPct = Math.min(100, Math.max(4, (valB / maxValForScale) * 100));

                      return (
                        <div key={runIdx} className="flex flex-col items-center space-y-2">
                          <div className="flex items-end space-x-3 h-36">
                            {/* Bar A */}
                            <div className="flex flex-col items-center group relative">
                              <div className="absolute -top-6 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-mono z-20">
                                {labelA}
                              </div>
                              <div 
                                className={`w-8 rounded-t-md ${colorA} transition-all duration-500 hover:brightness-110 shadow-xs`}
                                style={{ height: `${heightAPct}%` }}
                              />
                            </div>
                            {/* Bar B */}
                            <div className="flex flex-col items-center group relative">
                              <div className="absolute -top-6 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-mono z-20">
                                {labelB}
                              </div>
                              <div 
                                className={`w-8 rounded-t-md ${colorB} transition-all duration-500 hover:brightness-110 shadow-xs`}
                                style={{ height: `${heightBPct}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-xs font-bold text-gray-500">N = {run.datasetSize.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-4 text-[11px] font-semibold text-gray-600">
                  {activeBenchmarkTab === 'search' && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-rose-500 rounded" />
                        <span>Linear Search Comparisons</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-emerald-500 rounded" />
                        <span>Binary Search Comparisons</span>
                      </div>
                    </>
                  )}
                  {activeBenchmarkTab === 'sorting' && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-indigo-600 rounded" />
                        <span>Quick Sort Time (ms)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-violet-400 rounded" />
                        <span>Merge Sort Time (ms)</span>
                      </div>
                    </>
                  )}
                  {activeBenchmarkTab === 'maxFinder' && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-amber-500 rounded" />
                        <span>Brute Force comparisons</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 bg-teal-500 rounded" />
                        <span>Divide & Conquer comparisons</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Data Table Space */}
              <div className="xl:col-span-5 space-y-4">
                <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 font-bold text-gray-500 border-b border-gray-100">
                      <tr>
                        <th className="px-4 py-3">Dataset (N)</th>
                        <th className="px-4 py-3">Metric</th>
                        <th className="px-4 py-3 text-right">Linear / Quick</th>
                        <th className="px-4 py-3 text-right">Binary / Merge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-gray-600">
                      {benchmarkResults.map((run, i) => (
                        <React.Fragment key={i}>
                          {/* Search comparisons */}
                          <tr className="hover:bg-gray-50/50">
                            <td className="px-4 py-2 font-bold text-gray-900" rowspan="2">
                              {run.datasetSize.toLocaleString()}
                            </td>
                            <td className="px-4 py-2 text-gray-400">Search Comp.</td>
                            <td className="px-4 py-2 text-right font-mono font-bold text-rose-600">{run.linearSearch.comparisonsCount}</td>
                            <td className="px-4 py-2 text-right font-mono font-bold text-emerald-600">{run.binarySearch.comparisonsCount}</td>
                          </tr>
                          {/* Sort Execution Speed */}
                          <tr className="hover:bg-gray-50/50">
                            <td className="px-4 py-2 text-gray-400 border-b border-gray-100">Sort Time (ms)</td>
                            <td className="px-4 py-2 text-right font-mono font-bold text-indigo-600 border-b border-gray-100">{run.quickSort.executionTimeMs.toFixed(2)} ms</td>
                            <td className="px-4 py-2 text-right font-mono font-bold text-violet-600 border-b border-gray-100">{run.mergeSort.executionTimeMs.toFixed(2)} ms</td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Theoretical observations box */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200/60 space-y-2">
                  <h5 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-indigo-600" />
                    Performance Observations
                  </h5>
                  <ul className="text-xs text-gray-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>
                      <strong>Searching:</strong> As $N$ scales to 10,000, Linear Search average comparisons grow linearly ($O(N)$), matching around 5,000 steps. Binary Search stays flat, needing just <strong>$\approx 14$ comparisons</strong> ($O(\log N)$).
                    </li>
                    <li>
                      <strong>Sorting:</strong> Quick Sort typically runs faster than Merge Sort due to smaller constant factors and in-place sorting optimizations, although both share a theoretical average of $O(N \log N)$.
                    </li>
                    <li>
                      <strong>Max Finding:</strong> Both Brute Force and Divide & Conquer make exactly $N - 1$ score comparisons. The divide & conquer approach incurs additional stack frames overhead.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {benchmarkResults.length === 0 && !benchmarkLoading && (
          <div className="text-center py-12 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200" id="benchmark-empty-state">
            <Layers className="w-10 h-10 mx-auto text-gray-300" />
            <h4 className="text-sm font-bold text-gray-600 mt-3">Ready to simulate large-scale executions</h4>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">Click the button above to generate random databases and execute sorting/search algorithms in real time to capture practical metrics.</p>
          </div>
        )}
      </div>
    </div>
  );
}
