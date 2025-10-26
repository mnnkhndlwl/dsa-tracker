import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { DailySchedule } from '../types';

interface ScheduleCardProps {
  schedule: DailySchedule;
  onPress: () => void;
  onToggleComplete: () => void;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({
  schedule,
  onPress,
  onToggleComplete,
}) => {
  const isDarkMode = useColorScheme() === 'dark';

  const getDayName = (date: string) => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayIndex = new Date(date).getDay();
    return dayNames[dayIndex];
  };

  const getProgressPercentage = () => {
    const totalGoals =
      schedule.goals.problemsToSolve + schedule.goals.problemsToRevisit;
    const totalCompleted =
      schedule.completed.problemsSolved + schedule.completed.problemsRevisited;
    return totalGoals > 0 ? (totalCompleted / totalGoals) * 100 : 0;
  };

  const progressPercentage = getProgressPercentage();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#2C2C2E' : '#FFFFFF' },
        schedule.isComplete && styles.completedContainer,
      ]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <View style={styles.dayContainer}>
          <Text
            style={[
              styles.dayName,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            {getDayName(schedule.date)}
          </Text>
          <Text
            style={[styles.date, { color: isDarkMode ? '#8E8E93' : '#757575' }]}
          >
            {new Date(schedule.date).getDate()}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onToggleComplete}
          style={[
            styles.completeButton,
            schedule.isComplete && styles.completedButton,
          ]}
        >
          <Icon
            name={
              schedule.isComplete ? 'check-circle' : 'radio-button-unchecked'
            }
            size={24}
            color={schedule.isComplete ? '#4CAF50' : '#8E8E93'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.goalsContainer}>
          <View style={styles.goalItem}>
            <Icon name="code" size={16} color="#007AFF" />
            <Text
              style={[
                styles.goalText,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              Solve: {schedule.completed.problemsSolved}/
              {schedule.goals.problemsToSolve}
            </Text>
          </View>

          <View style={styles.goalItem}>
            <Icon name="refresh" size={16} color="#FF9800" />
            <Text
              style={[
                styles.goalText,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              Revisit: {schedule.completed.problemsRevisited}/
              {schedule.goals.problemsToRevisit}
            </Text>
          </View>

          <View style={styles.goalItem}>
            <Icon name="access-time" size={16} color="#4CAF50" />
            <Text
              style={[
                styles.goalText,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              Time: {schedule.completed.timeSpent}/{schedule.goals.timeGoal} min
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
          <Text
            style={[
              styles.progressText,
              { color: isDarkMode ? '#8E8E93' : '#757575' },
            ]}
          >
            {Math.round(progressPercentage)}%
          </Text>
        </View>

        {schedule.completed.notes && (
          <Text
            style={[
              styles.notes,
              { color: isDarkMode ? '#8E8E93' : '#757575' },
            ]}
            numberOfLines={2}
          >
            {schedule.completed.notes}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completedContainer: {
    opacity: 0.8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayName: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  date: {
    fontSize: 12,
    marginTop: 2,
  },
  completeButton: {
    padding: 4,
  },
  completedButton: {
    // Additional styles for completed state if needed
  },
  content: {
    gap: 8,
  },
  goalsContainer: {
    gap: 6,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  goalText: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  notes: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 4,
  },
});
