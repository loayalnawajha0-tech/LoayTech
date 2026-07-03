/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  HelpCircle, 
  Layers, 
  GraduationCap, 
  Database, 
  Activity, 
  ShieldCheck,
  Flame,
  Compass,
  ArrowRightLeft,
  Search,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

export default function ComplexityReport() {
  const [activeTopic, setActiveTopic] = useState<'matrix' | 'bruteForce' | 'divideConquer' | 'sorting' | 'binarySearch' | 'crud'>('matrix');

  return (
    <div className="space-y-8 animate-fade-in" id="complexity-report-root">
      {/* HEADER STATEMENT */}
      <div className="bg-indigo-900 text-white p-6 rounded-2xl border border-indigo-950 flex flex-col md:flex-row md:items-center justify-between gap-6" id="complexity-report-header">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-300" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">Al-Aqsa University · Computer Science</span>
          </div>
          <h2 className="text-xl font-black">Algorithmic Complexity & Theoretical Report</h2>
          <p className="text-xs text-indigo-200">Detailed Big O notation audits, recurrence relations, and mathematical proofs for the Smart Recruitment Management System.</p>
        </div>

        <span className="text-xs bg-indigo-800/80 border border-indigo-700/60 px-3.5 py-1.5 rounded-xl font-mono text-indigo-200">
          Instructor: Firas Foad Al-Ejla
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Rail */}
        <div className="lg:col-span-3 space-y-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-xs" id="complexity-nav-rail">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-2">Report Content</h4>
          
          <button
            id="nav-matrix"
            onClick={() => setActiveTopic('matrix')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'matrix'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span>1. Big-O Complexity Matrix</span>
          </button>

          <button
            id="nav-brute"
            onClick={() => setActiveTopic('bruteForce')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'bruteForce'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <Flame className="w-4 h-4 shrink-0 text-orange-500" />
            <span>2. Brute Force Analysis</span>
          </button>

          <button
            id="nav-dc"
            onClick={() => setActiveTopic('divideConquer')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'divideConquer'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>3. Divide & Conquer Max</span>
          </button>

          <button
            id="nav-sort"
            onClick={() => setActiveTopic('sorting')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'sorting'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4 shrink-0 text-indigo-500" />
            <span>4. Sorting Phase (Transform)</span>
          </button>

          <button
            id="nav-binary"
            onClick={() => setActiveTopic('binarySearch')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'binarySearch'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <Search className="w-4 h-4 shrink-0 text-sky-500" />
            <span>5. Binary Search Audit</span>
          </button>

          <button
            id="nav-crud"
            onClick={() => setActiveTopic('crud')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTopic === 'crud'
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <Database className="w-4 h-4 shrink-0 text-teal-500" />
            <span>6. Management CRUD Actions</span>
          </button>
        </div>

        {/* Content Pane */}
        <div className="lg:col-span-9 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs min-h-[480px]" id="complexity-content-pane">
          {/* TOPIC 1: THE COMPLEXITY MATRIX */}
          {activeTopic === 'matrix' && (
            <div className="space-y-6 animate-fade-in" id="report-matrix-section">
              <div>
                <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-600" />
                  Section 5: Comprehensive Complexity Matrix
                </h3>
                <p className="text-xs text-gray-500 mt-1">This table summarizes the time and space complexity audits of all implemented algorithms under various runtime conditions.</p>
              </div>

              <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3">Algorithm</th>
                      <th className="px-4 py-3">Best Case</th>
                      <th className="px-4 py-3">Average Case</th>
                      <th className="px-4 py-3">Worst Case</th>
                      <th className="px-4 py-3">Space Complexity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-700">
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        Brute Force Max
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(1)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        Divide & Conquer Max
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(log N)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        Quick Sort
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(N log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(N log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N²)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(log N)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <ArrowRightLeft className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                        Merge Sort
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(N log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(N log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        Binary Search
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(1)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(log N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(1)</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                        CRUD Operations
                      </td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Ω(1)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">Θ(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(N)</td>
                      <td className="px-4 py-3.5 font-mono text-indigo-600">O(1)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* General audit notes */}
              <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100 text-xs text-indigo-900 space-y-1.5">
                <span className="font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  Key Takeaways for Students:
                </span>
                <p className="leading-relaxed">
                  These mathematical complexities reflect the theoretical properties of each category. Brute force focuses on straightforward iterations, Divide & Conquer relies on recursive trees to break problems down, while Transform & Conquer changes the state of the structure (e.g. sorting) to allow incredibly fast searches later on.
                </p>
              </div>
            </div>
          )}

          {/* TOPIC 2: BRUTE FORCE ANALYSIS */}
          {activeTopic === 'bruteForce' && (
            <div className="space-y-4 animate-fade-in" id="report-brute-section">
              <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                Brute Force Maximum score Finder
              </h3>

              <div className="text-xs text-gray-600 space-y-4 leading-relaxed">
                <p>
                  <strong>Description:</strong> A straightforward linear scan of the elements to find the applicant with the highest evaluation score.
                </p>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                  <div className="font-bold text-gray-900">1. Mathematical Justification:</div>
                  <p>
                    Regardless of whether the array of size N is sorted or unsorted, to find the maximum element with 100% certainty, a brute-force approach MUST check every element at least once. It initializes `max` with index 0, and runs a loop from 1 to N - 1.
                  </p>
                  <p className="font-mono bg-white p-2.5 rounded border border-gray-200 text-[11px] text-gray-700">
                    Total Comparisons = N - 1
                    <br />
                    Recurrence Relation: T(N) = T(N - 1) + 1, where T(1) = 0
                  </p>
                  <p>
                    Solving the recurrence:
                    <br />
                    T(N) = T(N-2) + 1 + 1 = T(N-k) + k
                    <br />
                    Setting k = N-1 =&gt; T(N) = T(1) + N-1 = N-1 =&gt; O(N)
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-gray-900">2. Why is it "Brute Force"?</div>
                  <p>
                    It is considered brute force because it does not attempt to apply any smart optimizations, heuristics, or pre-sorting tricks. It simply tests all possibilities (checks every single element) one-by-one to find the correct answer.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-gray-900">3. Complexity Summary:</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Time Complexity:</strong> O(N) (requires exactly N-1 comparisons regardless of best, average, or worst case layout).</li>
                    <li><strong>Space Complexity:</strong> O(1) auxiliary space since it only stores a few primitive variables in memory (`maxIndex`, `i`).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TOPIC 3: DIVIDE & CONQUER */}
          {activeTopic === 'divideConquer' && (
            <div className="space-y-4 animate-fade-in" id="report-dc-section">
              <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-500" />
                Divide & Conquer Maximum score Finder
              </h3>

              <div className="text-xs text-gray-600 space-y-4 leading-relaxed">
                <p>
                  <strong>Description:</strong> Recursively splits the array into left and right halves, finds the maximum element in each half, and returns the larger of the two.
                </p>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                  <div className="font-bold text-gray-900">1. Mathematical Justification & Recurrence:</div>
                  <p>
                    The list of size N is divided into two halves. Each half of size N/2 is processed recursively. Combining the results takes exactly 1 comparison.
                  </p>
                  <p className="font-mono bg-white p-2.5 rounded border border-gray-200 text-[11px] text-gray-700">
                    Recurrence Relation: T(N) = 2T(N/2) + 1, where T(1) = 0
                  </p>
                  <p>
                    Let's solve the recurrence using the <strong>Master Theorem</strong>:
                    <br />
                    The equation is of the form T(N) = aT(N/b) + f(N)
                    <br />
                    Here a = 2, b = 2, and f(N) = 1.
                    <br />
                    N^(log_b a) = N^(log_2 2) = N¹ = N.
                    <br />
                    Since f(N) = 1 = O(N^(1 - ε)) for ε = 1, by Case 1 of the Master Theorem:
                    <br />
                    T(N) = Θ(N^(log_b a)) = Θ(N)
                  </p>
                  <p>
                    Alternatively, expanding the recursion tree shows we still perform exactly N-1 comparisons, matching Brute Force exactly in terms of comparisons.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-gray-900">2. Why is it "Divide & Conquer"?</div>
                  <p>
                    It explicitly conforms to the paradigm:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Divide:</strong> Splits the range index mid-way: `mid = (low + high) / 2`.</li>
                    <li><strong>Conquer:</strong> Recursively solves the sub-arrays to locate their respective local maximums.</li>
                    <li><strong>Combine:</strong> Performs a single comparison to output the overall maximum: `leftMax &gt;= rightMax ? leftMax : rightMax`.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-gray-900">3. Complexity Summary:</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Time Complexity:</strong> O(N) (making exactly N-1 comparisons, same as brute-force).</li>
                    <li><strong>Space Complexity:</strong> O(log N) because the recursion stack call depth reaches log N height.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TOPIC 4: SORTING PHASE */}
          {activeTopic === 'sorting' && (
            <div className="space-y-4 animate-fade-in" id="report-sort-section">
              <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-indigo-600" />
                Sorting Phase (Quick Sort vs Merge Sort)
              </h3>

              <div className="text-xs text-gray-600 space-y-4 leading-relaxed">
                <p>
                  <strong>Transform and Conquer:</strong> By spending O(N log N) sorting the elements initially, we structurally transform the layout of our collection, allowing all future searches to execute in ultra-fast O(log N) logarithmic time rather than slow O(N) linear time.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                    <div className="font-bold text-gray-900">Quick Sort Analysis:</div>
                    <p className="text-[11px]">
                      Quick Sort uses a partition pivot.
                      <br />
                      <strong>Average Case Recurrence:</strong>
                      <br />
                      T(N) = 2T(N/2) + Θ(N) =&gt; Θ(N log N)
                      <br />
                      <strong>Worst Case:</strong> If the pivot selected is always the smallest/largest element (e.g., if already sorted), the division is completely unbalanced:
                      <br />
                      T(N) = T(N-1) + O(N) =&gt; O(N²)
                      <br />
                      <strong>Space:</strong> O(log N) for call stack.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                    <div className="font-bold text-gray-900">Merge Sort Analysis:</div>
                    <p className="text-[11px]">
                      Merge Sort divides the array strictly in half and merges.
                      <br />
                      <strong>Recurrence (All Cases):</strong>
                      <br />
                      T(N) = 2T(N/2) + Θ(N)
                      <br />
                      Solving via Master Theorem (Case 2) where a=2, b=2, f(N)=N:
                      <br />
                      N^(log_2 2) = N¹ =&gt; f(N) = Θ(N log⁰ N)
                      <br />
                      Thus, T(N) = Θ(N log N) in all cases.
                      <br />
                      <strong>Space:</strong> O(N) because the merge phase creates duplicate helper arrays.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TOPIC 5: BINARY SEARCH */}
          {activeTopic === 'binarySearch' && (
            <div className="space-y-4 animate-fade-in" id="report-binary-section">
              <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <Search className="w-5 h-5 text-sky-500" />
                Binary Search Analysis
              </h3>

              <div className="text-xs text-gray-600 space-y-4 leading-relaxed">
                <p>
                  <strong>Description:</strong> Searches a sorted array by checking the middle element, eliminating half the remaining sub-array on each mismatch.
                </p>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                  <div className="font-bold text-gray-900">1. Recurrence Relation & Solve:</div>
                  <p>
                    On each step, the search space N is halved. A single comparison is made with the midpoint.
                  </p>
                  <p className="font-mono bg-white p-2.5 rounded border border-gray-200 text-[11px] text-gray-700">
                    Recurrence Relation: T(N) = T(N/2) + 1, where T(1) = 1
                  </p>
                  <p>
                    Let's solve the recurrence using Master Theorem:
                    <br />
                    a = 1, b = 2, f(N) = 1
                    <br />
                    N^(log_b a) = N^(log_2 1) = N⁰ = 1.
                    <br />
                    Since f(N) = 1 = Θ(1) = Θ(N^(log_b a)), Case 2 of the Master Theorem applies:
                    <br />
                    T(N) = Θ(N^(log_b a) log N) = Θ(1 * log N) = Θ(log N)
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-gray-900">2. Why sorting is mandatory before Binary Search:</div>
                  <p>
                    Binary search is predicated on order. If we search for ID `APP-00042` and the midpoint is `APP-00100`, because the array is sorted, we can declare with mathematical certainty that `APP-00042` is located in the left half, discarding the right half.
                  </p>
                  <p className="bg-amber-50 border border-amber-100 text-amber-800 p-3 rounded-lg">
                    <strong>Critical Failure in Unsorted Arrays:</strong> If the array is unsorted, `APP-00042` might actually be placed at the far right end. However, because our logic compared it to `APP-00100` and discarded the right half, the search completely fails and returns "Not Found" incorrectly. Order is the core foundation of logarithmic elimination.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TOPIC 6: CRUD OPERATIONS */}
          {activeTopic === 'crud' && (
            <div className="space-y-4 animate-fade-in" id="report-crud-section">
              <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-teal-500" />
                Applicant Management Operations (CRUD)
              </h3>

              <div className="text-xs text-gray-600 space-y-4 leading-relaxed">
                <p>
                  <strong>Description:</strong> Standard collection management actions: Add, Update, and Delete.
                </p>

                <div className="space-y-3">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-900 block">Add Applicant: $O(1)$ Average / $O(N)$ Worst Case</span>
                    <p className="mt-1">
                      Appending to an array is $O(1)$. However, because our business rules enforce that Applicant ID must be unique, we perform a linear search ($O(N)$) first to check for duplicates before inserting.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-900 block">Update/Edit Applicant: $O(N)$ Complexity</span>
                    <p className="mt-1">
                      Requires searching through the list linearly to locate the applicant with matching ID ($O(N)$ time), and then updating their properties in-place.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-900 block">Delete Applicant: $O(N)$ Complexity</span>
                    <p className="mt-1">
                      Requires traversing the array to find the item, removing it, and shifting subsequent elements left to close the gap (in JS, `filter` or `splice` requires traversing and copying up to $N$ elements).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
