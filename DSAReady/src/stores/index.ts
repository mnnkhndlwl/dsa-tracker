import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Problem, DailySchedule, Stats, NotificationSettings } from '../types';
import {
  mockProblems,
  mockDailySchedules,
  mockStats,
} from '../constants/mockData';

interface ProblemStore {
  problems: Problem[];
  addProblem: (problem: Omit<Problem, 'id'>) => void;
  updateProblem: (id: string, updates: Partial<Problem>) => void;
  deleteProblem: (id: string) => void;
  getProblemsForRevisit: (date: string) => Problem[];
  markRevisitComplete: (
    id: string,
    status: 'completed' | 'needs-rework',
  ) => void;
}

interface ScheduleStore {
  dailySchedules: DailySchedule[];
  currentWeek: DailySchedule[];
  addDailySchedule: (schedule: Omit<DailySchedule, 'id'>) => void;
  updateDailySchedule: (id: string, updates: Partial<DailySchedule>) => void;
  markDayComplete: (date: string) => void;
  getCurrentWeekSchedule: () => DailySchedule[];
}

interface StatsStore {
  stats: Stats;
  updateStats: (newStats: Partial<Stats>) => void;
  calculateStreak: () => void;
  updateWeeklyProgress: () => void;
}

interface NotificationStore {
  settings: NotificationSettings;
  updateSettings: (settings: Partial<NotificationSettings>) => void;
}

export const useProblemStore = create<ProblemStore>()(
  persist(
    (set, get) => ({
      problems: mockProblems,
      addProblem: problem => {
        const newProblem: Problem = {
          ...problem,
          id: Date.now().toString(),
        };
        set(state => ({
          problems: [...state.problems, newProblem],
        }));
      },
      updateProblem: (id, updates) => {
        set(state => ({
          problems: state.problems.map(problem =>
            problem.id === id ? { ...problem, ...updates } : problem,
          ),
        }));
      },
      deleteProblem: id => {
        set(state => ({
          problems: state.problems.filter(problem => problem.id !== id),
        }));
      },
      getProblemsForRevisit: date => {
        return get().problems.filter(
          problem =>
            problem.revisitDate === date && problem.revisitStatus === 'pending',
        );
      },
      markRevisitComplete: (id, status) => {
        set(state => ({
          problems: state.problems.map(problem =>
            problem.id === id ? { ...problem, revisitStatus: status } : problem,
          ),
        }));
      },
    }),
    {
      name: 'problem-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useScheduleStore = create<ScheduleStore>()(
  persist(
    (set, get) => ({
      dailySchedules: mockDailySchedules,
      currentWeek: [],
      addDailySchedule: schedule => {
        const newSchedule: DailySchedule = {
          ...schedule,
          id: Date.now().toString(),
        };
        set(state => ({
          dailySchedules: [...state.dailySchedules, newSchedule],
        }));
      },
      updateDailySchedule: (id, updates) => {
        set(state => ({
          dailySchedules: state.dailySchedules.map(schedule =>
            schedule.id === id ? { ...schedule, ...updates } : schedule,
          ),
        }));
      },
      markDayComplete: date => {
        set(state => ({
          dailySchedules: state.dailySchedules.map(schedule =>
            schedule.date === date
              ? { ...schedule, isComplete: true }
              : schedule,
          ),
        }));
      },
      getCurrentWeekSchedule: () => {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday

        const weekSchedules: DailySchedule[] = [];
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfWeek);
          date.setDate(startOfWeek.getDate() + i);
          const dateStr = date.toISOString().split('T')[0];

          const existingSchedule = get().dailySchedules.find(
            s => s.date === dateStr,
          );
          if (existingSchedule) {
            weekSchedules.push(existingSchedule);
          } else {
            weekSchedules.push({
              id: `temp-${dateStr}`,
              date: dateStr,
              goals: {
                problemsToSolve: 2,
                problemsToRevisit: 1,
                timeGoal: 90,
              },
              completed: {
                problemsSolved: 0,
                problemsRevisited: 0,
                timeSpent: 0,
                notes: '',
              },
              isComplete: false,
            });
          }
        }
        return weekSchedules;
      },
    }),
    {
      name: 'schedule-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useStatsStore = create<StatsStore>()(
  persist(
    (set, get) => ({
      stats: mockStats,
      updateStats: newStats => {
        set(state => ({
          stats: { ...state.stats, ...newStats },
        }));
      },
      calculateStreak: () => {
        const schedules = useScheduleStore.getState().dailySchedules;
        const sortedSchedules = schedules
          .filter(s => s.isComplete)
          .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          );

        let currentStreak = 0;
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];

        for (const schedule of sortedSchedules) {
          const scheduleDate = new Date(schedule.date);
          const daysDiff = Math.floor(
            (today.getTime() - scheduleDate.getTime()) / (1000 * 60 * 60 * 24),
          );

          if (daysDiff === currentStreak) {
            currentStreak++;
          } else {
            break;
          }
        }

        set(state => ({
          stats: {
            ...state.stats,
            currentStreak,
            longestStreak: Math.max(state.stats.longestStreak, currentStreak),
          },
        }));
      },
      updateWeeklyProgress: () => {
        // This would be called when problems are added/completed
        // For now, we'll keep the mock data
      },
    }),
    {
      name: 'stats-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useNotificationStore = create<NotificationStore>()(
  persist(
    set => ({
      settings: {
        dailyReminder: {
          enabled: true,
          time: '09:00',
        },
        weekendReminder: {
          enabled: true,
          time: '10:00',
        },
      },
      updateSettings: settings => {
        set(state => ({
          settings: { ...state.settings, ...settings },
        }));
      },
    }),
    {
      name: 'notification-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
