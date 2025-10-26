# DSA Ready - Web App 🚀

A beautiful, modern web application to track your Data Structures and Algorithms (DSA) progress, schedule, and consistency.

## ✨ Features

### 🏠 **Home Dashboard**

- Weekly schedule overview
- Daily goal setting and tracking
- Quick stats (problems solved, time spent, completed days)
- Motivational quotes
- Progress visualization

### 📝 **Problems Tracker**

- Add, edit, and delete problems
- Filter by difficulty (Easy, Medium, Hard) and platform (LeetCode, Codeforces, etc.)
- Tag system for problem categorization
- Notes and revisit scheduling
- Full CRUD operations

### 📊 **Stats Dashboard**

- Interactive charts (bar, pie, line charts)
- Progress tracking over time
- Achievement badges system
- Streak tracking
- Topic and difficulty breakdowns

### 🎨 **UI/UX Features**

- Clean, modern design (Apple Fitness/Notion style)
- Dark mode support with theme toggle
- Responsive design for all screen sizes
- Smooth animations and hover effects
- Beautiful charts and visualizations

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **Charts**: Recharts for beautiful data visualization
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for navigation
- **Build Tool**: Create React App

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dsa-ready-web
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 📱 Usage

### Adding Problems

1. Navigate to the **Problems** tab
2. Click **"Add Problem"** button
3. Fill in the problem details:
   - Title
   - Platform (LeetCode, Codeforces, etc.)
   - Difficulty (Easy, Medium, Hard)
   - Date solved
   - Tags (Array, String, DP, etc.)
   - Notes about your approach
   - Optional revisit date

### Setting Daily Goals

1. Go to the **Home** tab
2. Click **"+ Add goal"** on any day
3. Enter your daily DSA goal
4. Track your progress throughout the day

### Viewing Progress

1. Visit the **Stats** tab
2. View interactive charts showing:
   - Weekly progress trends
   - Problems by difficulty
   - Top problem topics
   - Achievement badges

## 🎯 Key Features

- **Persistent Data**: All your data is saved locally and persists between sessions
- **Real-time Stats**: Statistics update automatically as you add problems
- **Achievement System**: Earn badges for reaching milestones
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🔧 Customization

### Adding New Problem Tags

Edit `src/types/index.ts` to add new tags to the Tag type.

### Modifying Achievement Badges

Update the achievement logic in `src/components/Stats.tsx`.

### Styling Changes

Modify `tailwind.config.js` to customize colors, fonts, and other design tokens.

## 📈 Future Enhancements

- [ ] Export data to CSV/JSON
- [ ] Import problems from LeetCode API
- [ ] Study plan recommendations
- [ ] Time tracking with pomodoro timer
- [ ] Social features and leaderboards
- [ ] Mobile app (React Native)
- [ ] Backend integration for cloud sync

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by Apple Fitness and Notion's clean design
- Built with modern React patterns and best practices
- Charts powered by Recharts library

---

**Happy Coding! 🎉**

Start your DSA journey today and track your progress with DSA Ready!
