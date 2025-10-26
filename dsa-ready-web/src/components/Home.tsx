import React, { useState } from "react";
import { CheckCircle, Clock, Target } from "lucide-react";
import { useDailyScheduleStore } from "../stores";

const Home: React.FC = () => {
  const { dailySchedule, updateDailyEntry, markDayComplete } =
    useDailyScheduleStore();
  const [showAddGoal, setShowAddGoal] = useState<string | null>(null);
  const [newGoal, setNewGoal] = useState("");

  const currentWeekSchedule = dailySchedule.slice(-7); // Get last 7 days for demo

  const handleAddGoal = (date: string) => {
    if (newGoal.trim()) {
      updateDailyEntry(date, { goal: newGoal.trim() });
      setNewGoal("");
      setShowAddGoal(null);
    }
  };

  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const getMotivationalQuote = () => {
    const quotes = [
      "Consistency is the key to mastering algorithms! 🚀",
      "Every problem solved is a step closer to your goal! 💪",
      "Practice makes perfect - keep going! ⭐",
      "Today's effort is tomorrow's success! 🌟",
      "Small steps lead to big achievements! 🎯",
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome to DSA Ready! 🎯
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          {getMotivationalQuote()}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <Target className="w-8 h-8 text-primary-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                This Week
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentWeekSchedule.reduce(
                  (sum, day) => sum + day.problemsSolved,
                  0
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Time Spent
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(
                  currentWeekSchedule.reduce(
                    (sum, day) => sum + day.timeSpent,
                    0
                  ) / 60
                )}
                h
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Completed Days
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentWeekSchedule.filter((day) => day.completed).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            This Week's Schedule
          </h2>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {currentWeekSchedule.map((day) => (
              <div
                key={day.id}
                className={`p-4 rounded-lg border-2 ${
                  day.completed
                    ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                    : "border-gray-200 dark:border-gray-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {getDayName(day.date)}
                  </h3>
                  <button
                    onClick={() => markDayComplete(day.date, !day.completed)}
                    className={`p-1 rounded ${
                      day.completed
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    }`}
                  >
                    <CheckCircle className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  {day.goal ? (
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {day.goal}
                    </p>
                  ) : (
                    <button
                      onClick={() => setShowAddGoal(day.date)}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      + Add goal
                    </button>
                  )}

                  {showAddGoal === day.date && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={newGoal}
                        onChange={(e) => setNewGoal(e.target.value)}
                        placeholder="Enter daily goal..."
                        className="w-full px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleAddGoal(day.date)
                        }
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAddGoal(day.date)}
                          className="px-2 py-1 text-xs bg-primary-500 text-white rounded hover:bg-primary-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setShowAddGoal(null);
                            setNewGoal("");
                          }}
                          className="px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    <div>Problems: {day.problemsSolved}</div>
                    <div>Time: {day.timeSpent}m</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
