import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { useProblemStore } from '../stores';
import { Problem } from '../types';

const PLATFORMS = ['LeetCode', 'Codeforces', 'HackerRank', 'AtCoder', 'Other'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const COMMON_TAGS = [
  'Array',
  'String',
  'Hash Table',
  'DP',
  'Tree',
  'Graph',
  'BFS',
  'DFS',
  'Sliding Window',
  'Two Pointers',
  'Binary Search',
  'Sorting',
  'Greedy',
  'Stack',
  'Queue',
  'Linked List',
  'Math',
  'Backtracking',
  'Union Find',
];

export default function EditProblemScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const isDarkMode = useColorScheme() === 'dark';

  const { problemId } = route.params as { problemId: string };
  const { problems, updateProblem } = useProblemStore();

  const problem = problems.find(p => p.id === problemId);

  const [formData, setFormData] = useState({
    title: '',
    platform: 'LeetCode' as Problem['platform'],
    difficulty: 'Easy' as Problem['difficulty'],
    tags: [] as string[],
    notes: '',
    timeSpent: '',
    revisitDate: '',
  });

  useEffect(() => {
    if (problem) {
      setFormData({
        title: problem.title,
        platform: problem.platform,
        difficulty: problem.difficulty,
        tags: problem.tags,
        notes: problem.notes,
        timeSpent: problem.timeSpent?.toString() || '',
        revisitDate: problem.revisitDate || '',
      });
    }
  }, [problem]);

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

  const handleSave = () => {
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Please enter a problem title');
      return;
    }

    const updates: Partial<Problem> = {
      title: formData.title.trim(),
      platform: formData.platform,
      difficulty: formData.difficulty,
      tags: formData.tags,
      notes: formData.notes.trim(),
      timeSpent: formData.timeSpent ? parseInt(formData.timeSpent) : undefined,
      revisitDate: formData.revisitDate || undefined,
    };

    updateProblem(problemId, updates);
    Alert.alert('Success', 'Problem updated successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag],
    }));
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
        {/* Title */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Problem Title *
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7',
                color: isDarkMode ? '#FFFFFF' : '#000000',
                borderColor: isDarkMode ? '#38383A' : '#E5E5EA',
              },
            ]}
            placeholder="Enter problem title..."
            placeholderTextColor={isDarkMode ? '#8E8E93' : '#757575'}
            value={formData.title}
            onChangeText={text =>
              setFormData(prev => ({ ...prev, title: text }))
            }
          />
        </View>

        {/* Platform */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Platform
          </Text>
          <View style={styles.optionsContainer}>
            {PLATFORMS.map(platform => (
              <TouchableOpacity
                key={platform}
                style={[
                  styles.optionButton,
                  formData.platform === platform && styles.selectedOption,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
                ]}
                onPress={() =>
                  setFormData(prev => ({
                    ...prev,
                    platform: platform as Problem['platform'],
                  }))
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                    formData.platform === platform && styles.selectedOptionText,
                  ]}
                >
                  {platform}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Difficulty */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Difficulty
          </Text>
          <View style={styles.optionsContainer}>
            {DIFFICULTIES.map(difficulty => (
              <TouchableOpacity
                key={difficulty}
                style={[
                  styles.optionButton,
                  formData.difficulty === difficulty && styles.selectedOption,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
                ]}
                onPress={() =>
                  setFormData(prev => ({
                    ...prev,
                    difficulty: difficulty as Problem['difficulty'],
                  }))
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                    formData.difficulty === difficulty &&
                      styles.selectedOptionText,
                  ]}
                >
                  {difficulty}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tags */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Tags
          </Text>
          <View style={styles.tagsContainer}>
            {COMMON_TAGS.map(tag => (
              <TouchableOpacity
                key={tag}
                style={[
                  styles.tagButton,
                  formData.tags.includes(tag) && styles.selectedTag,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
                ]}
                onPress={() => toggleTag(tag)}
              >
                <Text
                  style={[
                    styles.tagText,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                    formData.tags.includes(tag) && styles.selectedTagText,
                  ]}
                >
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Spent */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Time Spent (minutes)
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7',
                color: isDarkMode ? '#FFFFFF' : '#000000',
                borderColor: isDarkMode ? '#38383A' : '#E5E5EA',
              },
            ]}
            placeholder="Enter time in minutes..."
            placeholderTextColor={isDarkMode ? '#8E8E93' : '#757575'}
            value={formData.timeSpent}
            onChangeText={text =>
              setFormData(prev => ({ ...prev, timeSpent: text }))
            }
            keyboardType="numeric"
          />
        </View>

        {/* Revisit Date */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Revisit Date
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7',
                color: isDarkMode ? '#FFFFFF' : '#000000',
                borderColor: isDarkMode ? '#38383A' : '#E5E5EA',
              },
            ]}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={isDarkMode ? '#8E8E93' : '#757575'}
            value={formData.revisitDate}
            onChangeText={text =>
              setFormData(prev => ({ ...prev, revisitDate: text }))
            }
          />
        </View>

        {/* Notes */}
        <View style={styles.inputContainer}>
          <Text
            style={[
              styles.label,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Notes
          </Text>
          <TextInput
            style={[
              styles.textArea,
              {
                backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7',
                color: isDarkMode ? '#FFFFFF' : '#000000',
                borderColor: isDarkMode ? '#38383A' : '#E5E5EA',
              },
            ]}
            placeholder="Add notes about your approach, solution, or learnings..."
            placeholderTextColor={isDarkMode ? '#8E8E93' : '#757575'}
            value={formData.notes}
            onChangeText={text =>
              setFormData(prev => ({ ...prev, notes: text }))
            }
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Icon name="save" size={20} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>Update Problem</Text>
        </TouchableOpacity>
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
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 100,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedOption: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedTag: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  selectedTagText: {
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 20,
  },
  saveButtonText: {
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
