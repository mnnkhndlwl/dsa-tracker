import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { useProblemStore } from '../stores';
import { Problem } from '../types';

export default function ProblemDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const isDarkMode = useColorScheme() === 'dark';

  const { problemId } = route.params as { problemId: string };
  const { problems, markRevisitComplete, deleteProblem } = useProblemStore();

  const problem = problems.find(p => p.id === problemId);

  if (!problem) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
        ]}
      >
        <Text
          style={[
            styles.errorText,
            { color: isDarkMode ? '#FFFFFF' : '#000000' },
          ]}
        >
          Problem not found
        </Text>
      </View>
    );
  }

  const handleEdit = () => {
    navigation.navigate('EditProblem' as never, { problemId } as never);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Problem',
      'Are you sure you want to delete this problem?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteProblem(problemId);
            navigation.goBack();
          },
        },
      ],
    );
  };

  const handleRevisitComplete = (status: 'completed' | 'needs-rework') => {
    markRevisitComplete(problemId, status);
    Alert.alert(
      'Revisit Updated',
      `Marked as ${
        status === 'completed' ? 'completed successfully' : 'needs rework'
      }`,
      [{ text: 'OK' }],
    );
  };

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

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      <View
        style={[
          styles.content,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text
              style={[
                styles.title,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              {problem.title}
            </Text>
            <View style={styles.platformContainer}>
              <Icon
                name="code"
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
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{problem.difficulty}</Text>
          </View>
        </View>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {problem.tags.map((tag, index) => (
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
        </View>

        {/* Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Icon name="event" size={20} color="#007AFF" />
            <View style={styles.detailContent}>
              <Text
                style={[
                  styles.detailLabel,
                  { color: isDarkMode ? '#8E8E93' : '#757575' },
                ]}
              >
                Date Solved
              </Text>
              <Text
                style={[
                  styles.detailValue,
                  { color: isDarkMode ? '#FFFFFF' : '#000000' },
                ]}
              >
                {new Date(problem.dateSolved).toLocaleDateString()}
              </Text>
            </View>
          </View>

          {problem.timeSpent && (
            <View style={styles.detailItem}>
              <Icon name="access-time" size={20} color="#4CAF50" />
              <View style={styles.detailContent}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: isDarkMode ? '#8E8E93' : '#757575' },
                  ]}
                >
                  Time Spent
                </Text>
                <Text
                  style={[
                    styles.detailValue,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {problem.timeSpent} minutes
                </Text>
              </View>
            </View>
          )}

          {problem.revisitDate && (
            <View style={styles.detailItem}>
              <Icon name="refresh" size={20} color="#FF9800" />
              <View style={styles.detailContent}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: isDarkMode ? '#8E8E93' : '#757575' },
                  ]}
                >
                  Revisit Date
                </Text>
                <Text
                  style={[
                    styles.detailValue,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {new Date(problem.revisitDate).toLocaleDateString()}
                </Text>
              </View>
            </View>
          )}

          {problem.revisitStatus && (
            <View style={styles.detailItem}>
              <Icon
                name={
                  problem.revisitStatus === 'completed'
                    ? 'check-circle'
                    : 'error'
                }
                size={20}
                color={
                  problem.revisitStatus === 'completed' ? '#4CAF50' : '#F44336'
                }
              />
              <View style={styles.detailContent}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: isDarkMode ? '#8E8E93' : '#757575' },
                  ]}
                >
                  Revisit Status
                </Text>
                <Text
                  style={[
                    styles.detailValue,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {problem.revisitStatus === 'completed'
                    ? 'Completed'
                    : 'Needs Rework'}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Notes */}
        {problem.notes && (
          <View style={styles.notesContainer}>
            <Text
              style={[
                styles.notesTitle,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              Notes
            </Text>
            <Text
              style={[
                styles.notesText,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              {problem.notes}
            </Text>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionsContainer}>
          {problem.revisitStatus === 'pending' && (
            <>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                onPress={() => handleRevisitComplete('completed')}
              >
                <Icon name="check" size={20} color="#FFFFFF" />
                <Text style={styles.actionText}>Mark as Completed</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: '#F44336' }]}
                onPress={() => handleRevisitComplete('needs-rework')}
              >
                <Icon name="refresh" size={20} color="#FFFFFF" />
                <Text style={styles.actionText}>Needs Rework</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#007AFF' }]}
            onPress={handleEdit}
          >
            <Icon name="edit" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Edit Problem</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#F44336' }]}
            onPress={handleDelete}
          >
            <Icon name="delete" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Delete Problem</Text>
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
  content: {
    margin: 16,
    borderRadius: 12,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  platformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  platform: {
    fontSize: 14,
    marginLeft: 4,
  },
  difficultyBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  detailsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  notesContainer: {
    marginBottom: 24,
  },
  notesTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  notesText: {
    fontSize: 16,
    lineHeight: 24,
  },
  actionsContainer: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});
