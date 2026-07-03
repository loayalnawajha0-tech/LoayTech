/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Applicant } from './types';

const FIRST_NAMES = [
  "Liam", "Noah", "Oliver", "Elijah", "William", "James", "Benjamin", "Lucas", "Henry", "Alexander",
  "Emma", "Olivia", "Ava", "Isabella", "Sophia", "Charlotte", "Mia", "Amelia", "Harper", "Evelyn",
  "Ahmad", "Fatima", "Mohamed", "Yasmin", "Omar", "Layla", "Youssef", "Noor", "Ali", "Mariam",
  "Carlos", "Sofia", "Mateo", "Valentina", "Diego", "Camila", "Elena", "Lucas", "Isabella", "Luis"
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Al-Nawajha", "Al-Ejla", "Nasser", "Haddad", "Sabbagh", "Khoury", "Hariri", "Zaidan", "Masri", "Gaza",
  "Rodriguez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Chen", "Li", "Wang", "Zhang", "Sato", "Suzuki", "Takahashi", "Kim", "Park", "Lee"
];

const SKILLS_POOL = [
  "React", "Node.js", "TypeScript", "Python", "Java", "C++", "Go", "Rust", "Swift",
  "Docker", "Kubernetes", "AWS", "SQL", "PostgreSQL", "NoSQL", "GraphQL",
  "Machine Learning", "Data Structures", "Algorithms", "System Design", "UI/UX Design",
  "Agile", "CI/CD", "Tailwind CSS", "Linux", "Cybersecurity", "TensorFlow", "PyTorch"
];

/**
 * Creates a unique padded applicant ID: APP-XXXXX
 */
export function formatId(num: number): string {
  return `APP-${String(num).padStart(5, '0')}`;
}

/**
 * Generates a single applicant with random realistic parameters.
 */
function generateRandomApplicant(numId: number): Applicant {
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  const name = `${firstName} ${lastName}`;

  const age = Math.floor(Math.random() * 43) + 22; // Age 22 to 64
  const experience = Math.floor(Math.random() * Math.min(18, age - 20)); // Experience logical with age

  // Select 2 to 6 random unique skills
  const numSkills = Math.floor(Math.random() * 5) + 2;
  const shuffledSkills = [...SKILLS_POOL].sort(() => 0.5 - Math.random());
  const skills = shuffledSkills.slice(0, numSkills);

  const score = Math.floor(Math.random() * 41) + 60; // Score 60 to 100

  return {
    id: formatId(numId),
    name,
    age,
    experience,
    skills,
    score
  };
}

/**
 * 10 Seed applicants to prepopulate the system.
 */
export const SEED_APPLICANTS: Applicant[] = [
  {
    id: "APP-00042",
    name: "Loay Al-Nawajha",
    age: 23,
    experience: 3,
    skills: ["React", "TypeScript", "Tailwind CSS", "Algorithms", "Data Structures"],
    score: 98
  },
  {
    id: "APP-00105",
    name: "Mohamed Nasser",
    age: 29,
    experience: 6,
    skills: ["Java", "Python", "C++", "System Design", "Kubernetes"],
    score: 95
  },
  {
    id: "APP-00003",
    name: "Yasmin Haddad",
    age: 26,
    experience: 4,
    skills: ["UI/UX Design", "React", "TypeScript", "Git"],
    score: 92
  },
  {
    id: "APP-00215",
    name: "Omar Sabbagh",
    age: 34,
    experience: 10,
    skills: ["Node.js", "AWS", "PostgreSQL", "Docker", "CI/CD"],
    score: 89
  },
  {
    id: "APP-00088",
    name: "Fatima Khoury",
    age: 22,
    experience: 1,
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
    score: 94
  },
  {
    id: "APP-00340",
    name: "Henry Smith",
    age: 41,
    experience: 15,
    skills: ["Java", "Spring Boot", "Oracle SQL", "Agile", "Linux"],
    score: 87
  },
  {
    id: "APP-00019",
    name: "Sophia Martinez",
    age: 31,
    experience: 8,
    skills: ["TypeScript", "GraphQL", "NoSQL", "Docker", "AWS"],
    score: 91
  },
  {
    id: "APP-00192",
    name: "Alex Johnson",
    age: 25,
    experience: 2,
    skills: ["React", "Tailwind CSS", "Git", "Figma"],
    score: 84
  },
  {
    id: "APP-00073",
    name: "Diego Gonzalez",
    age: 28,
    experience: 5,
    skills: ["C++", "Rust", "Linux", "Algorithms"],
    score: 96
  },
  {
    id: "APP-00256",
    name: "Charlotte Lee",
    age: 35,
    experience: 12,
    skills: ["Python", "PyTorch", "Kubernetes", "AWS", "System Design"],
    score: 90
  }
];

/**
 * Generates a dataset of unique applicants.
 * Shuffles the array to ensure it starts in an unsorted state.
 */
export function generateDataset(size: number): Applicant[] {
  const applicants: Applicant[] = [];
  
  // To avoid overlapping IDs with seed data, generate IDs from 1000 onwards, or just unique sequential numbers
  // Let's generate sequential IDs from 1 up to 'size'
  for (let i = 1; i <= size; i++) {
    applicants.push(generateRandomApplicant(i));
  }

  // Shuffle the dataset
  return applicants.sort(() => 0.5 - Math.random());
}
