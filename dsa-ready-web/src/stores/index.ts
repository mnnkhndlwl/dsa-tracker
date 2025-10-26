import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Problem, DailySchedule, Stats, Difficulty } from "../types";

// Mock data
const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    platform: "LeetCode",
    difficulty: "Easy",
    dateSolved: "2024-01-15",
    tags: ["Array", "Hash Table"],
    notes: "Used hash map for O(n) solution",
    revisitOn: "2024-01-22",
  },
  {
    id: "2",
    title: "Longest Substring Without Repeating Characters",
    platform: "LeetCode",
    difficulty: "Medium",
    dateSolved: "2024-01-16",
    tags: ["String", "Sliding Window"],
    notes: "Sliding window technique with hash set",
    revisitOn: "2024-01-23",
  },
  {
    id: "3",
    title: "Binary Tree Inorder Traversal",
    platform: "LeetCode",
    difficulty: "Easy",
    dateSolved: "2024-01-17",
    tags: ["Tree", "Stack"],
    notes: "Iterative solution using stack",
  },
];

const mockDailySchedule: DailySchedule[] = [
  {
    id: "1",
    date: "2024-01-15",
    goal: "Solve 3 problems",
    problemsSolved: 2,
    timeSpent: 120,
    notes: "Focused on array problems",
    completed: true,
  },
  {
    id: "2",
    date: "2024-01-16",
    goal: "Solve 2 problems",
    problemsSolved: 1,
    timeSpent: 90,
    notes: "Struggled with sliding window",
    completed: false,
  },
];

// Problem Store
interface ProblemState {
  problems: Problem[];
  addProblem: (problem: Omit<Problem, "id">) => void;
  updateProblem: (problem: Problem) => void;
  deleteProblem: (id: string) => void;
  markProblemAsRevisited: (id: string, status: "success" | "rework") => void;
  getProblemsForRevisit: (date: string) => Problem[];
}

export const useProblemStore = create<ProblemState>()(
  persist(
    (set, get) => ({
      problems: mockProblems,
      addProblem: (problem) => {
        const newProblem: Problem = {
          ...problem,
          id: Date.now().toString(),
        };
        set((state) => ({ problems: [...state.problems, newProblem] }));
      },
      updateProblem: (updatedProblem) =>
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === updatedProblem.id ? updatedProblem : p
          ),
        })),
      deleteProblem: (id) =>
        set((state) => ({
          problems: state.problems.filter((p) => p.id !== id),
        })),
      markProblemAsRevisited: (id, status) =>
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id
              ? {
                  ...p,
                  revisitCount: (p.revisitCount || 0) + 1,
                  revisitStatus: status,
                  lastRevisited: new Date().toISOString(),
                }
              : p
          ),
        })),
      getProblemsForRevisit: (date) => {
        return get().problems.filter((p) => p.revisitOn === date);
      },
    }),
    {
      name: "dsa-ready-problems",
    }
  )
);

// Daily Schedule Store
interface DailyScheduleState {
  dailySchedule: DailySchedule[];
  addDailyGoal: (date: string, goal: string) => void;
  updateDailyEntry: (date: string, updates: Partial<DailySchedule>) => void;
  markDayComplete: (date: string, completed: boolean) => void;
  getCurrentWeekSchedule: () => DailySchedule[];
}

export const useDailyScheduleStore = create<DailyScheduleState>()(
  persist(
    (set, get) => ({
      dailySchedule: mockDailySchedule,
      addDailyGoal: (date, goal) => {
        const existingEntry = get().dailySchedule.find(
          (entry) => entry.date === date
        );
        if (existingEntry) {
          set((state) => ({
            dailySchedule: state.dailySchedule.map((entry) =>
              entry.date === date ? { ...entry, goal } : entry
            ),
          }));
        } else {
          const newEntry: DailySchedule = {
            id: Date.now().toString(),
            date,
            goal,
            problemsSolved: 0,
            timeSpent: 0,
            notes: "",
            completed: false,
          };
          set((state) => ({
            dailySchedule: [...state.dailySchedule, newEntry],
          }));
        }
      },
      updateDailyEntry: (date, updates) =>
        set((state) => ({
          dailySchedule: state.dailySchedule.map((entry) =>
            entry.date === date ? { ...entry, ...updates } : entry
          ),
        })),
      markDayComplete: (date, completed) =>
        set((state) => ({
          dailySchedule: state.dailySchedule.map((entry) =>
            entry.date === date ? { ...entry, completed } : entry
          ),
        })),
      getCurrentWeekSchedule: () => {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());

        const weekSchedule: DailySchedule[] = [];
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfWeek);
          date.setDate(startOfWeek.getDate() + i);
          const dateString = date.toISOString().split("T")[0];

          const existingEntry = get().dailySchedule.find(
            (entry) => entry.date === dateString
          );
          if (existingEntry) {
            weekSchedule.push(existingEntry);
          } else {
            weekSchedule.push({
              id: Date.now().toString() + i,
              date: dateString,
              goal: "",
              problemsSolved: 0,
              timeSpent: 0,
              notes: "",
              completed: false,
            });
          }
        }
        return weekSchedule;
      },
    }),
    {
      name: "dsa-ready-schedule",
    }
  )
);

// Stats Store
interface StatsState {
  stats: Stats;
  updateStats: () => void;
}

const calculateStats = (
  problems: Problem[],
  dailySchedule: DailySchedule[]
): Stats => {
  const problemsByDifficulty: Record<Difficulty, number> = {
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };

  const problemsByTopic: Record<string, number> = {};

  problems.forEach((problem) => {
    problemsByDifficulty[problem.difficulty]++;
    problem.tags.forEach((tag) => {
      problemsByTopic[tag] = (problemsByTopic[tag] || 0) + 1;
    });
  });

  // Calculate streaks
  const sortedSchedule = dailySchedule
    .filter((entry) => entry.completed)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  const today = new Date();

  for (let i = sortedSchedule.length - 1; i >= 0; i--) {
    const entryDate = new Date(sortedSchedule[i].date);
    const daysDiff = Math.floor(
      (today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === currentStreak) {
      currentStreak++;
    } else {
      break;
    }
  }

  // Calculate longest streak
  for (let i = 0; i < sortedSchedule.length; i++) {
    if (
      i === 0 ||
      new Date(sortedSchedule[i].date).getTime() -
        new Date(sortedSchedule[i - 1].date).getTime() ===
        86400000
    ) {
      tempStreak++;
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  // Weekly progress (last 7 days)
  const weeklyProgress: number[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateString = date.toISOString().split("T")[0];
    const entry = dailySchedule.find((e) => e.date === dateString);
    weeklyProgress.push(entry?.problemsSolved || 0);
  }

  return {
    totalProblems: problems.length,
    problemsRevisited: problems.filter(
      (p) => p.revisitCount && p.revisitCount > 0
    ).length,
    currentStreak,
    longestStreak,
    problemsByDifficulty,
    problemsByTopic,
    weeklyProgress,
  };
};

export const useStatsStore = create<StatsState>()(
  persist(
    (set, get) => ({
      stats: {
        totalProblems: 0,
        problemsRevisited: 0,
        currentStreak: 0,
        longestStreak: 0,
        problemsByDifficulty: { Easy: 0, Medium: 0, Hard: 0 },
        problemsByTopic: {},
        weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
      },
      updateStats: () => {
        const problems = useProblemStore.getState().problems;
        const dailySchedule = useDailyScheduleStore.getState().dailySchedule;
        const newStats = calculateStats(problems, dailySchedule);
        set({ stats: newStats });
      },
    }),
    {
      name: "dsa-ready-stats",
    }
  )
);
