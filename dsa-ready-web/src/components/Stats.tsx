import React, { useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  useStatsStore,
  useProblemStore,
  useDailyScheduleStore,
} from "../stores";
import { TrendingUp, Target, Award, Clock } from "lucide-react";

const Stats: React.FC = () => {
  const { stats, updateStats } = useStatsStore();
  const { problems } = useProblemStore();
  const { dailySchedule } = useDailyScheduleStore();

  useEffect(() => {
    updateStats();
  }, [problems, dailySchedule, updateStats]);

  const difficultyData = Object.entries(stats.problemsByDifficulty).map(
    ([difficulty, count]) => ({
      difficulty,
      count,
      color:
        difficulty === "Easy"
          ? "#10B981"
          : difficulty === "Medium"
          ? "#F59E0B"
          : "#EF4444",
    })
  );

  const topicData = Object.entries(stats.problemsByTopic)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([topic, count]) => ({ topic, count }));

  const weeklyData = stats.weeklyProgress.map((count, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      problems: count,
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Your Progress Stats 📊
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Track your DSA journey and celebrate your achievements
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <Target className="w-8 h-8 text-primary-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Problems
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalProblems}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Current Streak
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.currentStreak} days
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <Award className="w-8 h-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Longest Streak
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.longestStreak} days
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Revisited
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.problemsRevisited}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Progress
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#F9FAFB",
                }}
              />
              <Line
                type="monotone"
                dataKey="problems"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Difficulty Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Problems by Difficulty
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={difficultyData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ difficulty, count }) => `${difficulty}: ${count}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {difficultyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#F9FAFB",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Topics */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Top Problem Topics
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topicData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis type="number" stroke="#6B7280" />
            <YAxis
              dataKey="topic"
              type="category"
              stroke="#6B7280"
              width={100}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                color: "#F9FAFB",
              }}
            />
            <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Achievement Badges */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Achievement Badges 🏆
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            className={`p-4 rounded-lg border-2 ${
              stats.totalProblems >= 10
                ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">
                {stats.totalProblems >= 10 ? "🥇" : "🥉"}
              </span>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">
                  Problem Solver
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Solve 10+ problems
                </p>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg border-2 ${
              stats.currentStreak >= 7
                ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">
                {stats.currentStreak >= 7 ? "🔥" : "📅"}
              </span>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">
                  Consistency King
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  7+ day streak
                </p>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg border-2 ${
              stats.problemsRevisited >= 5
                ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">
                {stats.problemsRevisited >= 5 ? "🔄" : "📚"}
              </span>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">
                  Master Reviser
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Revisit 5+ problems
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
