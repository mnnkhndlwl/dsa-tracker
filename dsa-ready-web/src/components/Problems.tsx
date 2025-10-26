import React, { useState } from "react";
import { Plus, Edit, Trash2, Calendar, Tag, ExternalLink } from "lucide-react";
import { useProblemStore } from "../stores";
import { Problem, Difficulty, Platform, Tag as TagType } from "../types";

const Problems: React.FC = () => {
  const { problems, addProblem, updateProblem, deleteProblem } =
    useProblemStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProblem, setEditingProblem] = useState<Problem | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | "All">(
    "All"
  );
  const [filterPlatform, setFilterPlatform] = useState<Platform | "All">("All");

  const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
  const platforms: Platform[] = [
    "LeetCode",
    "Codeforces",
    "HackerRank",
    "AtCoder",
    "Other",
  ];
  const tags: TagType[] = [
    "Array",
    "String",
    "Hash Table",
    "Dynamic Programming",
    "Graph",
    "Tree",
    "Binary Search",
    "Sorting",
    "Greedy",
    "Backtracking",
    "Stack",
    "Queue",
    "Linked List",
    "Two Pointers",
    "Sliding Window",
    "Math",
    "Bit Manipulation",
    "Other",
  ];

  const filteredProblems = problems.filter((problem) => {
    if (filterDifficulty !== "All" && problem.difficulty !== filterDifficulty)
      return false;
    if (filterPlatform !== "All" && problem.platform !== filterPlatform)
      return false;
    return true;
  });

  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20";
      case "Medium":
        return "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20";
      case "Hard":
        return "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20";
      default:
        return "text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20";
    }
  };

  const ProblemForm: React.FC<{
    problem?: Problem;
    onSave: (problem: Omit<Problem, "id">) => void;
    onCancel: () => void;
  }> = ({ problem, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
      title: problem?.title || "",
      platform: problem?.platform || "LeetCode",
      difficulty: problem?.difficulty || "Easy",
      dateSolved: problem?.dateSolved || new Date().toISOString().split("T")[0],
      tags: problem?.tags || [],
      notes: problem?.notes || "",
      revisitOn: problem?.revisitOn || "",
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave(formData);
    };

    const toggleTag = (tag: TagType) => {
      setFormData((prev) => ({
        ...prev,
        tags: prev.tags.includes(tag)
          ? prev.tags.filter((t) => t !== tag)
          : [...prev.tags, tag],
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {problem ? "Edit Problem" : "Add New Problem"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Problem Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Platform
                  </label>
                  <select
                    value={formData.platform}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        platform: e.target.value as Platform,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  >
                    {platforms.map((platform) => (
                      <option key={platform} value={platform}>
                        {platform}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Difficulty
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        difficulty: e.target.value as Difficulty,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                  >
                    {difficulties.map((difficulty) => (
                      <option key={difficulty} value={difficulty}>
                        {difficulty}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date Solved
                </label>
                <input
                  type="date"
                  value={formData.dateSolved}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      dateSolved: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 text-sm rounded-full border ${
                        formData.tags.includes(tag)
                          ? "bg-primary-500 text-white border-primary-500"
                          : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Revisit On (Optional)
                </label>
                <input
                  type="date"
                  value={formData.revisitOn}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      revisitOn: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-md hover:bg-primary-600"
                >
                  {problem ? "Update" : "Add"} Problem
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Problems ({filteredProblems.length})
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your DSA problem-solving journey
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Problem
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter by Difficulty
            </label>
            <select
              value={filterDifficulty}
              onChange={(e) =>
                setFilterDifficulty(e.target.value as Difficulty | "All")
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Difficulties</option>
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter by Platform
            </label>
            <select
              value={filterPlatform}
              onChange={(e) =>
                setFilterPlatform(e.target.value as Platform | "All")
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Platforms</option>
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="space-y-4">
        {filteredProblems.map((problem) => (
          <div
            key={problem.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {problem.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex items-center">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    {problem.platform}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(problem.dateSolved).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(
                    problem.difficulty
                  )}`}
                >
                  {problem.difficulty}
                </span>
                <button
                  onClick={() => setEditingProblem(problem)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteProblem(problem.id)}
                  className="p-2 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {problem.tags.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <Tag className="w-4 h-4 mr-1 text-gray-500" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Tags:
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {problem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {problem.notes && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Notes:</strong> {problem.notes}
                </p>
              </div>
            )}

            {problem.revisitOn && (
              <div className="text-sm text-blue-600 dark:text-blue-400">
                <strong>Revisit on:</strong>{" "}
                {new Date(problem.revisitOn).toLocaleDateString()}
              </div>
            )}
          </div>
        ))}

        {filteredProblems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No problems found matching your filters.
            </p>
          </div>
        )}
      </div>

      {/* Forms */}
      {showAddForm && (
        <ProblemForm
          onSave={(problem) => {
            addProblem(problem);
            setShowAddForm(false);
          }}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {editingProblem && (
        <ProblemForm
          problem={editingProblem}
          onSave={(problem) => {
            updateProblem({ ...problem, id: editingProblem.id });
            setEditingProblem(null);
          }}
          onCancel={() => setEditingProblem(null)}
        />
      )}
    </div>
  );
};

export default Problems;
