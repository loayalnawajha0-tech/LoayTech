/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Applicant, MaxResult, SortResult, SearchResult } from './types';

/**
 * Part A - Brute Force Algorithm
 * Scans the list linearly from start to finish to find the applicant with the highest score.
 */
export function bruteForceMax(applicants: Applicant[]): MaxResult {
  const start = performance.now();
  let comparisons = 0;

  if (applicants.length === 0) {
    return {
      applicant: null,
      stats: { executionTimeMs: 0, comparisonsCount: 0 }
    };
  }

  let maxApplicant = applicants[0];
  for (let i = 1; i < applicants.length; i++) {
    comparisons++;
    if (applicants[i].score > maxApplicant.score) {
      maxApplicant = applicants[i];
    }
  }

  const end = performance.now();
  return {
    applicant: maxApplicant,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Part B - Divide and Conquer Algorithm
 * Recursively divides the list in half, finds the max in each half, and combines them.
 */
export function divideAndConquerMax(applicants: Applicant[]): MaxResult {
  const start = performance.now();
  let comparisons = 0;

  function findMax(arr: Applicant[], low: number, high: number): Applicant | null {
    if (arr.length === 0) return null;
    if (low === high) return arr[low];

    const mid = Math.floor((low + high) / 2);
    const leftMax = findMax(arr, low, mid);
    const rightMax = findMax(arr, mid + 1, high);

    if (!leftMax) return rightMax;
    if (!rightMax) return leftMax;

    comparisons++;
    return leftMax.score >= rightMax.score ? leftMax : rightMax;
  }

  const maxApplicant = findMax(applicants, 0, applicants.length - 1);
  const end = performance.now();

  return {
    applicant: maxApplicant,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Part C - Transform and Conquer (Sorting - Quick Sort)
 * Sorts applicants in-place (on a copied array) by Applicant ID in ascending order.
 */
export function quickSort(applicants: Applicant[]): SortResult {
  const arr = [...applicants];
  let comparisons = 0;

  function sort(low: number, high: number) {
    if (low < high) {
      const pIdx = partition(low, high);
      sort(low, pIdx - 1);
      sort(pIdx + 1, high);
    }
  }

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      comparisons++;
      if (arr[j].id < pivot.id) {
        i++;
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
  }

  const start = performance.now();
  sort(0, arr.length - 1);
  const end = performance.now();

  return {
    sortedList: arr,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Part C - Transform and Conquer (Sorting - Merge Sort)
 * Sorts applicants recursively by Applicant ID in ascending order.
 */
export function mergeSort(applicants: Applicant[]): SortResult {
  let comparisons = 0;

  function sort(arr: Applicant[]): Applicant[] {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);
    return merge(sort(left), sort(right));
  }

  function merge(left: Applicant[], right: Applicant[]): Applicant[] {
    const result: Applicant[] = [];
    let l = 0, r = 0;
    while (l < left.length && r < right.length) {
      comparisons++;
      if (left[l].id <= right[r].id) {
        result.push(left[l]);
        l++;
      } else {
        result.push(right[r]);
        r++;
      }
    }
    return result.concat(left.slice(l)).concat(right.slice(r));
  }

  const start = performance.now();
  const sorted = sort([...applicants]);
  const end = performance.now();

  return {
    sortedList: sorted,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Part C - Binary Search
 * Searches for an applicant by ID in a pre-sorted array.
 */
export function binarySearch(sortedApplicants: Applicant[], id: string): SearchResult {
  const start = performance.now();
  let comparisons = 0;
  let low = 0;
  let high = sortedApplicants.length - 1;
  let found: Applicant | null = null;

  while (low <= high) {
    comparisons++;
    const mid = Math.floor((low + high) / 2);
    const midVal = sortedApplicants[mid].id;

    if (midVal === id) {
      found = sortedApplicants[mid];
      break;
    } else if (midVal < id) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  const end = performance.now();
  return {
    applicant: found,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Helper - Linear Search by ID (for comparison)
 * Scans list linearly to find the applicant with matching ID.
 */
export function linearSearchById(applicants: Applicant[], id: string): SearchResult {
  const start = performance.now();
  let comparisons = 0;
  let found: Applicant | null = null;

  for (let i = 0; i < applicants.length; i++) {
    comparisons++;
    if (applicants[i].id === id) {
      found = applicants[i];
      break;
    }
  }

  const end = performance.now();
  return {
    applicant: found,
    stats: {
      executionTimeMs: end - start,
      comparisonsCount: comparisons
    }
  };
}

/**
 * Helper - Linear Search by Name
 * Searches name utilizing a substring search, case-insensitive.
 * This is used in the main user search box.
 */
export function linearSearchByName(applicants: Applicant[], searchStr: string): Applicant[] {
  if (!searchStr) return applicants;
  const lowerStr = searchStr.toLowerCase();
  return applicants.filter(app => app.name.toLowerCase().includes(lowerStr));
}
