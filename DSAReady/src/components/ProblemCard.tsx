import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Problem } from '../types';

interface ProblemCardProps {
  problem: Problem;
  onPress: () => void;
  onEdit?: () => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onPress,
  onEdit,
}) => {
  const isDarkMode = useColorScheme() === 'dark';

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return '#4CAF50';
      case 'Medium':
        return '#FF9800';
      case 'Hard':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'LeetCode':
        return 'code';
      case 'Codeforces':
        return 'bug-report';
      case 'HackerRank':
        return 'star';
      default:
        return 'help';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#2C2C2E' : '#FFFFFF' },
      ]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text
            style={[
              styles.title,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
            numberOfLines={2}
          >
            {problem.title}
          </Text>
          <View style={styles.platformContainer}>
            <Icon
              name={getPlatformIcon(problem.platform)}
              size={16}
              color={isDarkMode ? '#8E8E93' : '#757575'}
            />
            <Text
              style={[
                styles.platform,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              {problem.platform}
            </Text>
          </View>
        </View>
        {onEdit && (
          <TouchableOpacity onPress={onEdit} style={styles.editButton}>
            <Icon name="edit" size={20} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.difficultyContainer}>
          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(problem.difficulty) },
            ]}
          >
            <Text style={styles.difficultyText}>{problem.difficulty}</Text>
          </View>
        </View>

        <View style={styles.tagsContainer}>
          {problem.tags.slice(0, 3).map((tag, index) => (
            <View
              key={index}
              style={[
                styles.tag,
                { backgroundColor: isDarkMode ? '#3A3A3C' : '#F2F2F7' },
              ]}
            >
              <Text
                style={[
                  styles.tagText,
                  { color: isDarkMode ? '#FFFFFF' : '#000000' },
                ]}
              >
                {tag}
              </Text>
            </View>
          ))}
          {problem.tags.length > 3 && (
            <Text
              style={[
                styles.moreTags,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              +{problem.tags.length - 3} more
            </Text>
          )}
        </View>

        <View style={styles.footer}>
          <Text
            style={[styles.date, { color: isDarkMode ? '#8E8E93' : '#757575' }]}
          >
            Solved: {new Date(problem.dateSolved).toLocaleDateString()}
          </Text>
          {problem.timeSpent && (
            <Text
              style={[
                styles.timeSpent,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              {problem.timeSpent} min
            </Text>
          )}
        </View>

        {problem.revisitDate && (
          <View style={styles.revisitContainer}>
            <Icon name="refresh" size={16} color="#FF9800" />
            <Text
              style={[
                styles.revisitText,
                { color: isDarkMode ? '#FF9800' : '#E65100' },
              ]}
            >
              Revisit: {new Date(problem.revisitDate).toLocaleDateString()}
            </Text>
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  platformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  platform: {
    fontSize: 12,
    marginLeft: 4,
  },
  editButton: {
    padding: 4,
  },
  content: {
    gap: 8,
  },
  difficultyContainer: {
    alignSelf: 'flex-start',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  moreTags: {
    fontSize: 12,
    alignSelf: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
  },
  timeSpent: {
    fontSize: 12,
    fontWeight: '500',
  },
  revisitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  revisitText: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
});
