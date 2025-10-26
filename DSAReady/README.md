# DSA Ready 📚

A comprehensive React Native app to track your Data Structures and Algorithms (DSA) progress, schedule, and consistency.

## 🎯 Features

### 🗓️ Daily Schedule & Planner

- Weekly view (Mon-Sun) with customizable daily goals
- Track problems solved, revisited, and time spent
- Progress visualization with completion status
- Notes for each day's learning

### 🧩 Problem Tracker

- Add problems with detailed metadata:
  - Title, platform (LeetCode, Codeforces, etc.)
  - Difficulty level (Easy, Medium, Hard)
  - Tags (Array, DP, Graphs, etc.)
  - Solution notes and time spent
  - Auto-scheduled revisit dates
- Filter and search functionality
- Edit and delete problems

### 🔁 Revisit Mode

- Weekend revisit reminders
- Mark problems as completed or needing rework
- Track revisit success rate

### 📊 Progress Dashboard

- Visual charts showing progress by:
  - Difficulty level
  - Platform
  - Problem tags
  - Weekly progress
- Streak tracking (current and longest)
- Comprehensive statistics

### ⏰ Notifications

- Daily DSA reminders (customizable time)
- Weekend revisit notifications
- Progress streak alerts

## 🛠️ Tech Stack

- **Framework:** React Native CLI with TypeScript
- **State Management:** Zustand with persistence
- **Navigation:** React Navigation (Tab + Stack)
- **Storage:** AsyncStorage for offline persistence
- **Charts:** Victory Native for data visualization
- **Notifications:** React Native Push Notification
- **Icons:** React Native Vector Icons

## 🚀 Getting Started

### Prerequisites

- Node.js (>= 20.19.4)
- React Native CLI
- iOS Simulator or Android Emulator
- Xcode (for iOS development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd DSAReady
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **iOS Setup**

   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the app**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android
   ```

## 📱 App Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProblemCard.tsx
│   └── ScheduleCard.tsx
├── screens/             # Screen components
│   ├── HomeScreen.tsx
│   ├── ProblemsScreen.tsx
│   ├── StatsScreen.tsx
│   ├── ProblemDetailScreen.tsx
│   ├── AddProblemScreen.tsx
│   └── EditProblemScreen.tsx
├── stores/              # Zustand state management
│   └── index.ts
├── types/               # TypeScript interfaces
│   └── index.ts
├── constants/           # Mock data and constants
│   └── mockData.ts
└── navigation/          # Navigation configuration
    └── AppNavigator.tsx
```

## 🎨 UI/UX Features

- **Clean Design:** Apple Fitness/Notion-inspired aesthetic
- **Dark Mode:** Full dark mode support
- **Smooth Animations:** React Native Reanimated
- **Responsive Layout:** Optimized for different screen sizes
- **Intuitive Navigation:** Tab-based navigation with stack screens

## 📊 Data Models

### Problem

```typescript
interface Problem {
  id: string;
  title: string;
  platform: 'LeetCode' | 'Codeforces' | 'HackerRank' | 'AtCoder' | 'Other';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  dateSolved: string;
  notes: string;
  revisitDate?: string;
  revisitStatus?: 'pending' | 'completed' | 'needs-rework';
  timeSpent?: number;
}
```

### Daily Schedule

```typescript
interface DailySchedule {
  id: string;
  date: string;
  goals: {
    problemsToSolve: number;
    problemsToRevisit: number;
    timeGoal: number;
  };
  completed: {
    problemsSolved: number;
    problemsRevisited: number;
    timeSpent: number;
    notes: string;
  };
  isComplete: boolean;
}
```

## 🔧 Customization

### Adding New Platforms

1. Update the `PLATFORMS` array in `AddProblemScreen.tsx` and `EditProblemScreen.tsx`
2. Add platform-specific icons in `ProblemCard.tsx`

### Adding New Tags

1. Update the `COMMON_TAGS` array in the problem screens
2. Tags are automatically included in statistics

### Modifying Charts

1. Edit chart configurations in `StatsScreen.tsx`
2. Victory Native supports various chart types and customizations

## 🚀 Future Enhancements

- [ ] Backend synchronization (Firebase/Supabase)
- [ ] Export progress to CSV/JSON
- [ ] Study timer with Pomodoro technique
- [ ] Problem difficulty prediction
- [ ] Social features (share progress)
- [ ] Advanced analytics and insights
- [ ] Offline-first architecture
- [ ] Widget support for iOS/Android

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React Native community for excellent documentation
- Victory team for beautiful chart components
- Zustand for simple state management
- All contributors and testers

---

**Happy Coding! 🚀**

_Track your DSA journey and become interview-ready with DSA Ready!_
