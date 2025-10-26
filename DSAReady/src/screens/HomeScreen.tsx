import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  VictoryChart,
  VictoryBar,
  VictoryPie,
  VictoryTheme,
} from 'victory-native';

import { ScheduleCard } from '../components/ScheduleCard';
import { ProblemCard } from '../components/ProblemCard';
import { useScheduleStore } from '../stores';
import { useProblemStore } from '../stores';
import { useStatsStore } from '../stores';

export default function HomeScreen() {
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';

  const { getCurrentWeekSchedule, markDayComplete } = useScheduleStore();
  const { problems } = useProblemStore();
  const { stats } = useStatsStore();

  const [currentWeek, setCurrentWeek] = useState(getCurrentWeekSchedule());
  const [recentProblems, setRecentProblems] = useState(problems.slice(0, 3));

  useEffect(() => {
    setCurrentWeek(getCurrentWeekSchedule());
    setRecentProblems(problems.slice(0, 3));
  }, [problems]);

  const handleSchedulePress = (schedule: any) => {
    // Navigate to detailed schedule view
    Alert.alert('Schedule Details', `Goals for ${schedule.date}`);
  };

  const handleToggleComplete = (date: string) => {
    markDayComplete(date);
    setCurrentWeek(getCurrentWeekSchedule());
  };

  const handleProblemPress = (problemId: string) => {
    navigation.navigate('ProblemDetail' as never, { problemId } as never);
  };

  const handleAddProblem = () => {
    navigation.navigate('AddProblem' as never);
  };

  const getMotivationalQuote = () => {
    const quotes = [
      'Consistency is the key to mastering DSA!',
      'Every problem solved is a step closer to your goal.',
      'Practice makes perfect. Keep going!',
      "Today's struggle is tomorrow's strength.",
      'Small steps lead to big achievements.',
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <View>
          <Text
            style={[
              styles.greeting,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Good morning! 👋
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: isDarkMode ? '#8E8E93' : '#757575' },
            ]}
          >
            {getMotivationalQuote()}
          </Text>
        </View>
        <TouchableOpacity onPress={handleAddProblem} style={styles.addButton}>
          <Icon name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stats Overview */}
      <View
        style={[
          styles.statsContainer,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? '#FFFFFF' : '#000000' },
          ]}
        >
          Today's Progress
        </Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#4CAF50' }]}>
              {stats.currentStreak}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Day Streak
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#007AFF' }]}>
              {stats.totalProblemsSolved}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Problems Solved
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#FF9800' }]}>
              {stats.totalProblemsRevisited}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Revisited
            </Text>
          </View>
        </View>
      </View>

      {/* Weekly Schedule */}
      <View
        style={[
          styles.section,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            This Week
          </Text>
          <TouchableOpacity>
            <Text style={[styles.viewAll, { color: '#007AFF' }]}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {currentWeek.map(schedule => (
            <ScheduleCard
              key={schedule.id}
              schedule={schedule}
              onPress={() => handleSchedulePress(schedule)}
              onToggleComplete={() => handleToggleComplete(schedule.date)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Recent Problems */}
      <View
        style={[
          styles.section,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Recent Problems
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Problems' as never)}
          >
            <Text style={[styles.viewAll, { color: '#007AFF' }]}>View All</Text>
          </TouchableOpacity>
        </View>
        {recentProblems.map(problem => (
          <ProblemCard
            key={problem.id}
            problem={problem}
            onPress={() => handleProblemPress(problem.id)}
          />
        ))}
      </View>

      {/* Quick Actions */}
      <View
        style={[
          styles.section,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? '#FFFFFF' : '#000000' },
          ]}
        >
          Quick Actions
        </Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#007AFF' }]}
            onPress={handleAddProblem}
          >
            <Icon name="add" size={24} color="#FFFFFF" />
            <Text style={styles.actionText}>Add Problem</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#FF9800' }]}
            onPress={() => navigation.navigate('Stats' as never)}
          >
            <Icon name="analytics" size={24} color="#FFFFFF" />
            <Text style={styles.actionText}>View Stats</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  section: {
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
