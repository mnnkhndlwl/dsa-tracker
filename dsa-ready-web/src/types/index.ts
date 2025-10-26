export interface Problem {
  id: string;
  title: string;
  platform: Platform;
  difficulty: Difficulty;
  dateSolved: string;
  tags: Tag[];
  notes: string;
  revisitOn?: string;
  revisitCount?: number;
  revisitStatus?: "success" | "rework";
  lastRevisited?: string;
}

export interface DailySchedule {
  id: string;
  date: string;
  goal: string;
  problemsSolved: number;
  timeSpent: number; // in minutes
  notes: string;
  completed: boolean;
}

export interface Stats {
  totalProblems: number;
  problemsRevisited: number;
  currentStreak: number;
  longestStreak: number;
  problemsByDifficulty: Record<Difficulty, number>;
  problemsByTopic: Record<string, number>;
  weeklyProgress: number[];
}

export type Difficulty = "Easy" | "Medium" | "Hard";
export type Platform =
  | "LeetCode"
  | "Codeforces"
  | "HackerRank"
  | "AtCoder"
  | "Other";
export type Tag =
  | "Array"
  | "String"
  | "Hash Table"
  | "Dynamic Programming"
  | "Graph"
  | "Tree"
  | "Binary Search"
  | "Sorting"
  | "Greedy"
  | "Backtracking"
  | "Stack"
  | "Queue"
  | "Linked List"
  | "Two Pointers"
  | "Sliding Window"
  | "Math"
  | "Bit Manipulation"
  | "Other";
