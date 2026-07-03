/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Applicant {
  id: string; // E.g., "APP-001" or numeric string
  name: string;
  age: number;
  experience: number; // Years of Experience
  skills: string[];
  score: number; // Evaluation Score (e.g., 0 to 100)
}

export interface AlgorithmicStats {
  executionTimeMs: number;
  comparisonsCount: number;
}

export interface SearchResult {
  applicant: Applicant | null;
  stats: AlgorithmicStats;
}

export interface MaxResult {
  applicant: Applicant | null;
  stats: AlgorithmicStats;
}

export interface SortResult {
  sortedList: Applicant[];
  stats: AlgorithmicStats;
}

export interface BenchmarkRun {
  datasetSize: number;
  linearSearch: AlgorithmicStats;
  binarySearch: AlgorithmicStats;
  bruteForceMax: AlgorithmicStats;
  divideConquerMax: AlgorithmicStats;
  quickSort: AlgorithmicStats;
  mergeSort: AlgorithmicStats;
}
