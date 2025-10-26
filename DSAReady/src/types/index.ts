export interface Problem {
  id: string;
  title: string;
  platform: 'LeetCode' | 'Codeforces' | 'HackerRank' | 'AtCoder' | 'Other';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  dateSolved: string;
  notes: string;
  revisitDate?: string;
  revisitStatus?: 'pending' | 'completed' | 'needs-rework';
  timeSpent?: number; // in minutes
}

export interface DailySchedule {
  id: string;
  date: string; // YYYY-MM-DD format
  goals: {
    problemsToSolve: number;
    problemsToRevisit: number;
    timeGoal: number; // in minutes
  };
  completed: {
    problemsSolved: number;
    problemsRevisited: number;
    timeSpent: number;
    notes: string;
  };
  isComplete: boolean;
}

export interface Stats {
  totalProblemsSolved: number;
  totalProblemsRevisited: number;
  currentStreak: number;
  longestStreak: number;
  problemsByDifficulty: {
    easy: number;
    medium: number;
    hard: number;
  };
  problemsByPlatform: Record<string, number>;
  problemsByTag: Record<string, number>;
  weeklyProgress: {
    week: string;
    problemsSolved: number;
    problemsRevisited: number;
  }[];
}

export interface NotificationSettings {
  dailyReminder: {
    enabled: boolean;
    time: string; // HH:MM format
  };
  weekendReminder: {
    enabled: boolean;
    time: string; // HH:MM format
  };
}

export type RootStackParamList = {
  MainTabs: undefined;
  ProblemDetail: { problemId: string };
  AddProblem: undefined;
  EditProblem: { problemId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Problems: undefined;
  Stats: undefined;
};
