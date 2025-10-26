import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  Dimensions,
} from 'react-native';
import {
  VictoryChart,
  VictoryBar,
  VictoryPie,
  VictoryTheme,
  VictoryAxis,
} from 'victory-native';

import { useStatsStore } from '../stores';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
  const isDarkMode = useColorScheme() === 'dark';
  const { stats } = useStatsStore();

  const difficultyData = [
    { x: 'Easy', y: stats.problemsByDifficulty.easy },
    { x: 'Medium', y: stats.problemsByDifficulty.medium },
    { x: 'Hard', y: stats.problemsByDifficulty.hard },
  ];

  const platformData = Object.entries(stats.problemsByPlatform).map(
    ([platform, count]) => ({
      x: platform,
      y: count,
    }),
  );

  const tagData = Object.entries(stats.problemsByTag)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)
    .map(([tag, count]) => ({
      x: tag,
      y: count,
    }));

  const weeklyData = stats.weeklyProgress.map(week => ({
    x: week.week,
    y: week.problemsSolved,
  }));

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return '#4CAF50';
    if (streak >= 7) return '#FF9800';
    return '#F44336';
  };

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      {/* Streak Stats */}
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
          Streak Stats
        </Text>
        <View style={styles.streakContainer}>
          <View style={styles.streakItem}>
            <Text
              style={[
                styles.streakNumber,
                { color: getStreakColor(stats.currentStreak) },
              ]}
            >
              {stats.currentStreak}
            </Text>
            <Text
              style={[
                styles.streakLabel,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Current Streak
            </Text>
          </View>
          <View style={styles.streakItem}>
            <Text style={[styles.streakNumber, { color: '#007AFF' }]}>
              {stats.longestStreak}
            </Text>
            <Text
              style={[
                styles.streakLabel,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Longest Streak
            </Text>
          </View>
        </View>
      </View>

      {/* Overall Stats */}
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
          Overall Progress
        </Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#4CAF50' }]}>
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
              Problems Revisited
            </Text>
          </View>
        </View>
      </View>

      {/* Difficulty Distribution */}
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
          Problems by Difficulty
        </Text>
        <View style={styles.chartContainer}>
          <VictoryChart
            theme={VictoryTheme.material}
            width={width - 64}
            height={200}
            domainPadding={20}
          >
            <VictoryAxis
              style={{
                axis: { stroke: isDarkMode ? '#8E8E93' : '#757575' },
                tickLabels: { fill: isDarkMode ? '#8E8E93' : '#757575' },
              }}
            />
            <VictoryAxis
              dependentAxis
              style={{
                axis: { stroke: isDarkMode ? '#8E8E93' : '#757575' },
                tickLabels: { fill: isDarkMode ? '#8E8E93' : '#757575' },
              }}
            />
            <VictoryBar
              data={difficultyData}
              style={{
                data: {
                  fill: ({ datum }) => {
                    switch (datum.x) {
                      case 'Easy':
                        return '#4CAF50';
                      case 'Medium':
                        return '#FF9800';
                      case 'Hard':
                        return '#F44336';
                      default:
                        return '#007AFF';
                    }
                  },
                },
              }}
            />
          </VictoryChart>
        </View>
      </View>

      {/* Platform Distribution */}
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
          Problems by Platform
        </Text>
        <View style={styles.chartContainer}>
          <VictoryPie
            data={platformData}
            width={width - 64}
            height={200}
            colorScale={['#007AFF', '#4CAF50', '#FF9800', '#F44336', '#9C27B0']}
            labelRadius={60}
            style={{
              labels: {
                fill: isDarkMode ? '#FFFFFF' : '#000000',
                fontSize: 12,
                fontWeight: 'bold',
              },
            }}
          />
        </View>
      </View>

      {/* Weekly Progress */}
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
          Weekly Progress
        </Text>
        <View style={styles.chartContainer}>
          <VictoryChart
            theme={VictoryTheme.material}
            width={width - 64}
            height={200}
            domainPadding={20}
          >
            <VictoryAxis
              style={{
                axis: { stroke: isDarkMode ? '#8E8E93' : '#757575' },
                tickLabels: { fill: isDarkMode ? '#8E8E93' : '#757575' },
              }}
            />
            <VictoryAxis
              dependentAxis
              style={{
                axis: { stroke: isDarkMode ? '#8E8E93' : '#757575' },
                tickLabels: { fill: isDarkMode ? '#8E8E93' : '#757575' },
              }}
            />
            <VictoryBar
              data={weeklyData}
              style={{
                data: { fill: '#007AFF' },
              }}
            />
          </VictoryChart>
        </View>
      </View>

      {/* Top Tags */}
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
          Top Problem Tags
        </Text>
        <View style={styles.tagsContainer}>
          {tagData.map((tag, index) => (
            <View key={tag.x} style={styles.tagItem}>
              <View style={styles.tagInfo}>
                <Text
                  style={[
                    styles.tagName,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {tag.x}
                </Text>
                <Text
                  style={[
                    styles.tagCount,
                    { color: isDarkMode ? '#8E8E93' : '#757575' },
                  ]}
                >
                  {tag.y} problems
                </Text>
              </View>
              <View style={styles.tagBar}>
                <View
                  style={[
                    styles.tagBarFill,
                    {
                      width: `${
                        (tag.y / Math.max(...tagData.map(t => t.y))) * 100
                      }%`,
                      backgroundColor: '#007AFF',
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  streakContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  streakItem: {
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 32,
    fontWeight: '700',
  },
  streakLabel: {
    fontSize: 14,
    marginTop: 4,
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
  chartContainer: {
    alignItems: 'center',
  },
  tagsContainer: {
    gap: 12,
  },
  tagItem: {
    gap: 4,
  },
  tagInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagName: {
    fontSize: 14,
    fontWeight: '500',
  },
  tagCount: {
    fontSize: 12,
  },
  tagBar: {
    height: 4,
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
    overflow: 'hidden',
  },
  tagBarFill: {
    height: '100%',
    borderRadius: 2,
  },
});
