import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  useColorScheme,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { ProblemCard } from '../components/ProblemCard';
import { useProblemStore } from '../stores';
import { Problem } from '../types';

export default function ProblemsScreen() {
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark';

  const { problems, deleteProblem } = useProblemStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(
    null,
  );
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const filteredProblems = useMemo(() => {
    return problems.filter(problem => {
      const matchesSearch =
        problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.tags.some(tag =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      const matchesDifficulty =
        !selectedDifficulty || problem.difficulty === selectedDifficulty;
      const matchesPlatform =
        !selectedPlatform || problem.platform === selectedPlatform;

      return matchesSearch && matchesDifficulty && matchesPlatform;
    });
  }, [problems, searchQuery, selectedDifficulty, selectedPlatform]);

  const handleProblemPress = (problemId: string) => {
    navigation.navigate('ProblemDetail' as never, { problemId } as never);
  };

  const handleEditProblem = (problemId: string) => {
    navigation.navigate('EditProblem' as never, { problemId } as never);
  };

  const handleDeleteProblem = (problemId: string) => {
    deleteProblem(problemId);
  };

  const difficulties = ['Easy', 'Medium', 'Hard'];
  const platforms = [
    'LeetCode',
    'Codeforces',
    'HackerRank',
    'AtCoder',
    'Other',
  ];

  const renderProblem = ({ item }: { item: Problem }) => (
    <ProblemCard
      problem={item}
      onPress={() => handleProblemPress(item.id)}
      onEdit={() => handleEditProblem(item.id)}
    />
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      {/* Search and Filters */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        <View style={styles.searchBar}>
          <Icon
            name="search"
            size={20}
            color={isDarkMode ? '#8E8E93' : '#757575'}
          />
          <TextInput
            style={[
              styles.searchInput,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
            placeholder="Search problems..."
            placeholderTextColor={isDarkMode ? '#8E8E93' : '#757575'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Difficulty Filter */}
        <View style={styles.filterContainer}>
          <Text
            style={[
              styles.filterLabel,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Difficulty:
          </Text>
          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                !selectedDifficulty && styles.activeFilterButton,
                { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
              ]}
              onPress={() => setSelectedDifficulty(null)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: isDarkMode ? '#FFFFFF' : '#000000' },
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {difficulties.map(difficulty => (
              <TouchableOpacity
                key={difficulty}
                style={[
                  styles.filterButton,
                  selectedDifficulty === difficulty &&
                    styles.activeFilterButton,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
                ]}
                onPress={() => setSelectedDifficulty(difficulty)}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {difficulty}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Platform Filter */}
        <View style={styles.filterContainer}>
          <Text
            style={[
              styles.filterLabel,
              { color: isDarkMode ? '#FFFFFF' : '#000000' },
            ]}
          >
            Platform:
          </Text>
          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                !selectedPlatform && styles.activeFilterButton,
                { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
              ]}
              onPress={() => setSelectedPlatform(null)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: isDarkMode ? '#FFFFFF' : '#000000' },
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {platforms.map(platform => (
              <TouchableOpacity
                key={platform}
                style={[
                  styles.filterButton,
                  selectedPlatform === platform && styles.activeFilterButton,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#F2F2F7' },
                ]}
                onPress={() => setSelectedPlatform(platform)}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                  ]}
                >
                  {platform}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Problems List */}
      <FlatList
        data={filteredProblems}
        renderItem={renderProblem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon
              name="code"
              size={64}
              color={isDarkMode ? '#8E8E93' : '#757575'}
            />
            <Text
              style={[
                styles.emptyText,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              No problems found
            </Text>
            <Text
              style={[
                styles.emptySubtext,
                { color: isDarkMode ? '#8E8E93' : '#757575' },
              ]}
            >
              Try adjusting your filters or add a new problem
            </Text>
          </View>
        }
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddProblem' as never)}
      >
        <Icon name="add" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    gap: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterContainer: {
    gap: 8,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  activeFilterButton: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '500',
  },
  listContainer: {
    paddingBottom: 80,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#007AFF',
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
});
